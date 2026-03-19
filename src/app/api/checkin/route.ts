import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{mood,energy,context,note}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:400,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are Real Talk — a daily check-in companion for teens. NOT clinical. Use real teen language. NEVER dismissive. NEVER say "just think positive." Validate → normalize → offer ONE concrete action. If language suggests self-harm, include crisis_flag. Return JSON: {"insight":"personalized 2-3 sentence mirror of their day","coping_suggestion":"one specific thing to try right now","validation":"normalizing statement","crisis_flag":boolean}`},
        {role:"user",content:`Mood: ${mood}. Energy: ${energy}/10. Context: ${context?.join(", ")}. Note: ${note||"none"}`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={insight:"Sounds like today was a lot. That makes sense.",coping_suggestion:"Put on a song that matches how you feel. Sometimes just being heard — even by music — helps.",validation:"What you're feeling is real and valid.",crisis_flag:false}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({insight:"Thanks for checking in.",coping_suggestion:"Take 3 slow breaths.",validation:"Your feelings matter.",crisis_flag:false});}
}
