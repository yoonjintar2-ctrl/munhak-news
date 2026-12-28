export const secs=3;export const opts={bg:0xf2f2ee,fog:null};
export default function(K){const {scene,cam}=K;K.ground(scene,{color:'#eeeeea',line:'#e0e0dc',tiles:4,repeat:6});
const P=K.person(scene,{x:0,z:0,rot:Math.PI+0.35,coat:3027512,outfit:'longcoat',skirt:null,hair:'cap',seed:127});
cam.position.set(0,3.3,8.5);cam.lookAt(0,2.2,0);return (t,ph)=>P.act('lookAround',ph);}