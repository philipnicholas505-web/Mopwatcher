import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
export const supabase = createClient("https://rqteikrncvzllhpowuzm.supabase.co", "sb_publishable_LV8SpFophsvhNRSC0N6AcQ_TqQpo0qi");
const $ = (id) => document.getElementById(id);
const role = document.body.dataset.role || (location.pathname.startsWith("/provider") ? "provider" : "customer");
const home = role === "provider" ? "/provider/dashboard.html" : "/customer/dashboard.html";
const login = role === "provider" ? "/provider/auth.html" : "/customer/auth.html";
const say = (message, error=false) => { const el=$("auth-message"); if(el){el.textContent=message;el.dataset.error=error?"true":"false";} };
export async function currentProfile(){
 const {data:{user},error}=await supabase.auth.getUser();
 if(error || !user) return null;
 const {data:profile,error:profileError}=await supabase.from("profiles").select("id,role,full_name").eq("id",user.id).single();
 if(profileError || !profile) return null;
 return {user,profile};
}
async function initAuth(){
 const form=$("auth-form");
 if(!form) return;
 const mode=$("auth-mode");
 const providerFields=$("provider-fields");
 const toggle=()=>{
  const signup=mode.value==="signup";
  $("name-field").hidden=!signup;
  if(providerFields) providerFields.hidden=!(signup && role==="provider");
  $("submit-auth").textContent=signup?"Create account":"Sign in";
 };
 mode.addEventListener("change",toggle); toggle();
 form.addEventListener("submit",async e=>{
  e.preventDefault(); const button=$("submit-auth"); button.disabled=true; say("Please wait…");
  const email=$("email").value.trim(); const password=$("password").value;
  try{
   if(mode.value==="signup"){
    const metadata={role,full_name:$("full-name").value.trim()};
    if(role==="provider") metadata.business_name=$("business-name").value.trim();
    const {data,error}=await supabase.auth.signUp({email,password,options:{data:metadata,emailRedirectTo:location.origin+login}});
    if(error) throw error;
    if(data.session){location.assign(home);return;}
    say("Account created. Check your email to confirm your address, then sign in.");
   }else{
    const {data,error}=await supabase.auth.signInWithPassword({email,password});
    if(error) throw error;
    const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",data.user.id).single();
    if(profileError || !profile) throw new Error("Your account profile could not be loaded. Please contact support.");
    if(profile.role!==role){await supabase.auth.signOut();throw new Error("This account belongs to the "+(profile.role==="provider"?"MopMatcher provider":"MopMatch customer")+" portal.");}
    location.assign(home);
   }
  }catch(err){say(err.message||"Something went wrong. Please try again.",true);}
  finally{button.disabled=false;}
 });
 const {data:{user}}=await supabase.auth.getUser();
 if(user){const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).single(); if(profile?.role===role) location.assign(home);}
}
async function initDashboard(){
 if(!$("dashboard-content")) return;
 const result=await currentProfile();
 if(!result || result.profile.role!==role){await supabase.auth.signOut();location.replace(login);return;}
 $("account-email").textContent=result.user.email||"";
 $("account-name").textContent=result.profile.full_name||"Welcome";
 if(role==="provider"){
  const {data:provider,error}=await supabase.from("provider_accounts").select("business_name,status").eq("user_id",result.user.id).single();
  if(error) throw error;
  $("business-name-display").textContent=provider.business_name||"Add your business name";
  $("provider-status").textContent=provider.status==="approved"?"Approved provider":provider.status==="suspended"?"Account suspended":"Pending approval";
  $("provider-status").dataset.status=provider.status;
 }
 $("sign-out").addEventListener("click",async()=>{await supabase.auth.signOut();location.assign(login);});
}
initAuth();
initDashboard().catch(err=>{say(err.message||"Unable to load your account.",true);});
