# RUNBOOK — 04:52 음성 수집 + 영상 5편 렌더 + 유튜브 API 업로드 (클라우드만, Sonnet) — 2026-11-27~

> **⏸ 2026-12-29 04:49 발행인 지시로 제작 무기한 보류.** 04:52 영상 작업·20:37 초안 작업 예약은 꺼 두었고, munhak-stats 워크플로도 꺼 두었다. 다시 시작할 때: ① 발행인이 YT_CLIENT_SECRET 정리 → yt-upload --check 로 토큰 확인 ② 두 예약 작업 켜기 ③ `gh workflow enable munhak-stats.yml`.
D = 오늘(Asia/Seoul). 무인 실행: 묻지 않는다, 승인 요청 금지. **맥·브라우저·컴퓨터 사용 도구는 쓰지 않는다.**
흐름: 전날 20:37 초안이 tts/typecast/*-D.json 을 push → Actions typecast-tts 가 tts-out 브랜치에 zip → 이 작업이 받아서 사이트 mp3 + 영상 → yt-queue → Actions yt-upload.

1. `cd /home/claude/munhak-news && git pull -q` (없으면 clone). `grep -c "\"$D:" video/uploaded.json` 이 5면 "이미 올림" 보고하고 끝.
2. 음성: `bash scripts/daily/collect_tc.sh D 60` — zip 을 받아 /tmp/q/out 에 푼다(12/16~ 영상 전용이라 mnews 가 없으면 사이트 mp3 없이 '영상 전용' 줄로 끝 — 정상). 마지막 줄들에 mp3 개수와 **타입캐스트 글자 수**가 나온다.
   zip 이 60분 안에 안 나오면: tts/typecast/*-D.json 이 main 에 있는지 확인 → 없으면 `python3 scripts/tts/to_typecast.py D` 로 만들어 push 하고 한 번 더 기다림(40분). 그래도 없으면 보고하고 끝(06:40 발행은 음성 없이 나감).
3. 렌더: `nohup bash scripts/daily/render_all.sh D > /tmp/v/render_all.log 2>&1 &` 후 `sleep 540` 으로 기다리며 `cat /tmp/v/render-D.txt` (5편 qa 줄 + title 줄이 나오면 끝). `qa ❌` 인 편은 올리지 않는다(queue_all 이 자동으로 건너뜀).
4. 업로드: `bash scripts/daily/queue_all.sh D` → yt-queue 브랜치에 올리고 yt-upload 실행(video/kick.txt push).
   5~10분 뒤 `git pull -q && python3 -c "import json;[print(x['key'],x['id'],x.get('captions',''),x.get('playlists','')) for x in json.load(open('video/uploaded.json')) if x['key'].startswith('D:')]"` 로 확인.
   안 올라갔으면 Actions 로그 대신 `git ls-remote origin yt-queue` 와 kick 을 한 번 더(`bash scripts/video/yt_kick.sh`). 일일 업로드 한도 오류면 24시간 다시 시도하지 않는다.
   최종 화면(엔딩 화면)은 API 로 못 넣는다 — 생략.
   **토큰 확인(12/29~)**: `git pull -q && python3 -c "import json;d=json.load(open('video/yt_check.json'));print(d.get('at'),d.get('token_status','OK'),d.get('token_error',''))"` — token_status 가 있으면(401 invalid_client 등) 업로드가 안 된 것. 보고 첫 줄에 "유튜브 시크릿 문제로 업로드 안 됨 — YT_CLIENT_SECRET 확인 필요"를 적는다(대기열은 남아 있다. 다시 렌더하지 않는다).
5. 분석(소곤수첩 방식, 5분): docs/MUNHAK_DAILY.md '하는 법' 대로 `python3 scripts/video/stats.py show` → 일지 맨 위에 4줄 적고 push. 바꾸는 결정은 일요일에만 한 가지.
보고(존댓말 3줄 + 성적 1줄): 5편 링크(https://youtu.be/<id>), 타입캐스트 글자 수(하루 목표 4,500자 안쪽 / 월 14만 자), 문제 1줄.
절대 규칙: 중복 업로드 금지(uploaded.json 키), 로그인·결제 금지, 토큰·키를 출력하거나 파일에 쓰지 않는다.
