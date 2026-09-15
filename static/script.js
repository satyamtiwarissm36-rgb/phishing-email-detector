const email=document.getElementById("email");
const analyze=document.getElementById("analyze");
const clear=document.getElementById("clear");
const sample=document.getElementById("sample");
const result=document.getElementById("result");
const loading=document.getElementById("loading");
const status=document.getElementById("status");
const score=document.getElementById("score");
const bar=document.getElementById("bar");
const message=document.getElementById("message");
const findings=document.getElementById("findings");

sample.onclick=()=>email.value=`From: security-alert@paypa1-support.com
Subject: URGENT: Your account will be suspended

Dear Customer,
We detected unusual activity. Verify your account immediately.
Click here: http://paypa1-security-verification.example/login
Please provide your password and OTP to complete verification.`;

clear.onclick=()=>{email.value="";result.classList.add("hidden")};

analyze.onclick=async()=>{
  const text=email.value.trim();
  if(!text){alert("Please paste an email first.");return}
  loading.classList.remove("hidden"); result.classList.add("hidden");
  try{
    const response=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:text})});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||"Request failed");
    showResult(data);
  }catch(error){
    alert("Could not analyze the email. Make sure Flask is running.");
  }finally{loading.classList.add("hidden")}
};

function showResult(data){
  result.classList.remove("hidden");
  score.textContent=data.score+"/100";
  bar.style.width=data.score+"%";
  if(data.score>=60){
    status.textContent="High Risk — Likely Phishing";
    message.textContent="Several phishing indicators were detected. Do not click links or share sensitive information.";
  }else if(data.score>=30){
    status.textContent="Medium Risk — Be Careful";
    message.textContent="Some warning signs were detected. Verify the sender independently.";
  }else{
    status.textContent="Low Risk — No Major Indicators";
    message.textContent="No strong indicators were detected, but this does not guarantee safety.";
  }
  findings.innerHTML=data.findings.length
    ? data.findings.map(f=>`<div class="finding"><strong>⚠️ ${f.title}</strong><small>${f.detail}</small></div>`).join("")
    : `<div class="finding"><strong>✅ No obvious warning signs</strong><small>Basic checks found no common phishing patterns.</small></div>`;
}