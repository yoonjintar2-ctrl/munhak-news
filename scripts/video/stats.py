"""문학늬우스 채널 성적 기록 — 소곤수첩(usstock-news scripts/video/palja/stats.py) 분석 방식을 가져옴(12/29 발행인 "소곤수첩의 분석 방향 참고해서 개선").
munhak-stats.yml 이 세 시간마다 돌린다 → data/munhak_stats.json (읽기만, 영상은 절대 건드리지 않는다)
- 조회수·좋아요·댓글: 실시간(Data API). 공개 뒤 3·12·24·48시간 조회수를 맞춰 비교(깃허브 예약이 늦어도 앞뒤 기록으로 어림).
- 끝까지 본 비율·참여 조회·유입 경로·남아 있는 비율 곡선: Analytics API(이틀쯤 늦음). 토큰에 yt-analytics.readonly 권한이 없으면
  '분석 권한 없음'만 적고 넘어간다(조회수 기록은 그대로).
- 종류(kind): 영상 길이·제목으로 food(문학 한술) / short(1분 고전·현대 쇼츠) / full(본편) 구분. 연필이 동작·장면 동작은 make_short 가 남긴
  shorts/moves/<날짜>-<코너>.json 이 있으면 붙인다(어느 동작이 잘 됐는지 비교용).
python3 scripts/video/stats.py         → 모으기(Actions 에서만, 시크릿 필요)
python3 scripts/video/stats.py show    → 표로 보기(어디서나)
python3 scripts/video/stats.py week    → 지난 7일 종류별 평균(일요일 분석용)"""
import json, os, re, sys, datetime as dt
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = os.path.join(R, 'data', 'munhak_stats.json')
API = 'https://www.googleapis.com/youtube/v3'; ANA = 'https://youtubeanalytics.googleapis.com/v2/reports'
iso = lambda s: dt.datetime.fromisoformat(s.replace('Z', '+00:00')); now = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
KST = dt.timezone(dt.timedelta(hours=9))


def secs(d):
    m = re.match(r'P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', d or ''); g = [int(x or 0) for x in m.groups()] if m else [0] * 4
    return g[0] * 86400 + g[1] * 3600 + g[2] * 60 + g[3]


def kind(title, sec):
    if '문학 한술' in title: return 'food'
    return 'short' if sec <= 180 else 'full'


def collect():
    import requests; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import upload as U
    H = {'Authorization': 'Bearer ' + U.token()}
    D = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else dict(channel=[], videos={})
    ch = requests.get(API + '/channels', headers=H, params=dict(part='contentDetails,statistics', mine='true'), timeout=30).json()['items'][0]
    if ch['id'] != 'UCC6rvGkmmC-HgWYxdJ6KP-g': sys.exit('다른 채널 토큰 — 기록 안 함')
    up = ch['contentDetails']['relatedPlaylists']['uploads']
    ids = [x['contentDetails']['videoId'] for x in requests.get(API + '/playlistItems', headers=H, params=dict(part='contentDetails', playlistId=up, maxResults=50), timeout=30).json().get('items', [])]
    for v in requests.get(API + '/videos', headers=H, params=dict(part='snippet,status,statistics,contentDetails', id=','.join(ids)), timeout=30).json().get('items', []):
        st = v['status']; pub = st.get('publishAt') if st['privacyStatus'] != 'public' else v['snippet']['publishedAt']
        if st['privacyStatus'] != 'public' and v['id'] not in D['videos']: continue
        s, cd = v['statistics'], v['contentDetails']; e = D['videos'].setdefault(v['id'], dict(log=[]))
        sec = secs(cd['duration']); e.update(title=v['snippet']['title'], published=v['snippet']['publishedAt'] if st['privacyStatus'] == 'public' else (pub or v['snippet']['publishedAt']),
                                             privacy=st['privacyStatus'], sec=sec, kind=kind(v['snippet']['title'], sec), limits=dict(rating=cd.get('contentRating'), region=cd.get('regionRestriction')))
        if e['privacy'] == 'public': e['log'].append([now.isoformat(), int(s.get('viewCount', 0)), int(s.get('likeCount', 0)), int(s.get('commentCount', 0))]); e['log'] = e['log'][-120:]
    D['channel'] = (D['channel'] + [[now.isoformat(), int(ch['statistics'].get('subscriberCount', 0)), int(ch['statistics'].get('viewCount', 0))]])[-400:]; D['made'] = now.isoformat()
    b = dict(ids='channel==MINE', startDate='2026-11-13', endDate=now.strftime('%F')); D['analytics'] = 'ok'

    def q(**p):
        if D['analytics'] != 'ok': return []
        r = requests.get(ANA, headers=H, params={**b, **p}, timeout=30)
        if r.status_code in (401, 403): D['analytics'] = '분석 권한 없음(토큰에 yt-analytics.readonly 추가 필요)'; print(D['analytics']); return []
        if not r.ok: print('분석 실패', r.status_code, r.text[:160].replace('\n', ' ')); return []
        return r.json().get('rows') or []
    for r in q(metrics='views,engagedViews,averageViewDuration,averageViewPercentage,subscribersGained', dimensions='video', sort='-views', maxResults=50):
        if r[0] in D['videos']: D['videos'][r[0]]['late'] = dict(views=r[1], engaged=r[2], avg_sec=r[3], avg_pct=r[4], subs=r[5])
    for i, e in D['videos'].items():
        if e['log'] and e['log'][-1][1] >= 20 and (now - iso(e['published'])).days <= 14:
            e['source'] = q(metrics='views', dimensions='insightTrafficSourceType', filters=f'video=={i}', sort='-views')
            t = q(metrics='audienceWatchRatio', dimensions='elapsedVideoTimeRatio', filters=f'video=={i}')
            if t: e['curve'] = [round(x[1], 2) for x in t][::5]
    attach_moves(D)
    os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(D, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def attach_moves(D):
    """video/uploaded.json 의 key(예: 2026-12-29:4-classic)와 shorts/out/*.moves.json(make_short 기록)을 이어 붙인다."""
    try: L = {x['id']: x['key'] for x in json.load(open(os.path.join(R, 'video', 'uploaded.json'), encoding='utf-8'))}
    except Exception: L = {}
    for i, e in D['videos'].items():
        if i in L: e['key'] = L[i]
        k = e.get('key', '')
        if ':' in k:
            d, n = k.split(':', 1); f = os.path.join(R, 'shorts', 'moves', f'{d}-{n.split("-", 1)[-1]}.json')
            if os.path.exists(f): e['moves'] = json.load(open(f, encoding='utf-8'))


def at(e, h):                                               # 공개 h시간 때 조회수. 앞뒤 기록을 이어 어림하고, 기록이 멀면 없음
    p = iso(e['published']); L = [(0., 0)] + [((iso(x[0]) - p).total_seconds() / 3600, x[1]) for x in e['log']]
    a = [x for x in L if x[0] <= h]; b = [x for x in L if x[0] >= h]; m = max(1.5, h * .15)
    if b and b[0][0] - h <= m / 3: return b[0][1]
    if not b: return a[-1][1] if h - a[-1][0] <= m / 3 else None
    if h - a[-1][0] > m and b[0][0] - h > m: return a[-1][1] if a[-1][0] and a[-1][1] == b[0][1] else None
    return round(a[-1][1] + (b[0][1] - a[-1][1]) * (h - a[-1][0]) / (b[0][0] - a[-1][0]))


def show():
    D = json.load(open(OUT, encoding='utf-8')); c = D['channel'][-1]; print('기록', D['made'], '구독', c[1], '총조회', c[2] if len(c) > 2 else '-', '| 분석:', D.get('analytics'))
    print('공개(한국) | 종류 | 3h | 12h | 24h | 48h | 지금 | 좋아요 | 본 비율% | 쇼츠 피드 | 제목')
    for i, e in sorted(D['videos'].items(), key=lambda x: x[1]['published'], reverse=True)[:40]:
        l = e['log'][-1] if e['log'] else [0, 0, 0, 0]; s = dict(e.get('source') or [])
        print(iso(e['published']).astimezone(KST).strftime('%m/%d %H:%M'), e['kind'], *['-' if at(e, h) is None else at(e, h) for h in (3, 12, 24, 48)], l[1], l[2],
              round(e.get('late', {}).get('avg_pct', 0)) or '-', s.get('SHORTS', '-'), e['title'][:30] + ('' if e['privacy'] == 'public' else ' (비공개)'), sep=' | ')
        if e.get('moves'): print('     동작:', e['moves'])
        if e.get('curve'): print('     남아 있는 비율(처음→끝):', e['curve'])
        if any((e.get('limits') or {}).get(k) for k in ('rating', 'region')): print('     제한:', e['limits'])


def week():
    D = json.load(open(OUT, encoding='utf-8')); cut = now - dt.timedelta(days=7); G = {}
    for e in D['videos'].values():
        if e['privacy'] != 'public' or iso(e['published']) < cut - dt.timedelta(days=2) or iso(e['published']) > now - dt.timedelta(hours=24): continue
        v = at(e, 24); G.setdefault(e['kind'], []).append((v, e.get('late', {}).get('avg_pct'), e['title'][:24]))
    for k, L in G.items():
        vs = [x[0] for x in L if x[0] is not None]; ps = [x[1] for x in L if x[1]]
        print(f'{k}: {len(L)}편 · 24h 조회 평균 {round(sum(vs) / len(vs)) if vs else "-"} · 본 비율 평균 {round(sum(ps) / len(ps)) if ps else "-"}%')
        for v, p, t in sorted(L, key=lambda x: -(x[0] or 0))[:3]: print('   ', v, p, t)


if __name__ == '__main__':
    a = sys.argv[1:]
    show() if a == ['show'] else week() if a == ['week'] else (collect(), show())
