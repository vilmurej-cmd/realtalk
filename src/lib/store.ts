"use client";
export interface CheckIn{date:string;mood:string;energy:number;context:string[];note:string}
export const moods=[{e:"😊",l:"Happy"},{e:"😌",l:"Calm"},{e:"😤",l:"Frustrated"},{e:"😢",l:"Sad"},{e:"😰",l:"Anxious"},{e:"😡",l:"Angry"},{e:"😴",l:"Exhausted"},{e:"🥰",l:"Loved"},{e:"😔",l:"Down"},{e:"🤩",l:"Excited"},{e:"😶",l:"Numb"},{e:"🫠",l:"Overwhelmed"}];
export const contexts=["School stress","Friend drama","Family stuff","Social media","Relationship","Body image","Loneliness","Nothing specific"];
export function getCheckIns():CheckIn[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("rt_checkins")||"[]")}catch{return[]}}
export function logCheckIn(c:CheckIn){if(typeof window==="undefined")return;const cs=getCheckIns();cs.unshift(c);localStorage.setItem("rt_checkins",JSON.stringify(cs.slice(0,365)))}
