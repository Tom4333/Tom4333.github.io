/* Tom-Clara Workshop · invited family workspace */
(() => {
  'use strict';
  const URL='https://fudtyrfcltxrffultgnz.supabase.co';
  const KEY='sb_publishable_wwaedN6MGVJpjpO1ahOY4A_yQw0m-m_';
  const STORAGE_KEY='sb-fudtyrfcltxrffultgnz-auth-token';
  const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function cachedActor(raw=localStorage.getItem(STORAGE_KEY)){
    try{const x=JSON.parse(raw||'null');return x?.user?.id||x?.currentSession?.user?.id||null}catch{return null}
  }
  async function resolve(client,expected){
    if(!expected?.id)throw Error('Sign in first.');
    const {data,error}=await client.rpc('workshop_shared_owner');
    if(error)throw Error('Shared workspace could not be verified. Ask Tom to check the setup. ('+error.message+')');
    if(typeof data!=='string'||!uuid.test(data))throw Error('This account has not been invited to the shared Workshop.');
    const s=await client.auth.getSession();
    if(s.error||s.data.session?.user?.id!==expected.id)throw Error('Account changed; sign in again.');
    return data;
  }
  function onOtherAccountChange(fn){
    window.addEventListener('storage',e=>{
      if(e.key===STORAGE_KEY&&cachedActor(e.oldValue)!==cachedActor(e.newValue))fn();
      else if(e.key===null)fn();
    });
  }
  window.WorkshopAuth={URL,KEY,STORAGE_KEY,resolve,cachedActor,onOtherAccountChange,
    makeClient:()=>window.supabase.createClient(URL,KEY)};
})();
