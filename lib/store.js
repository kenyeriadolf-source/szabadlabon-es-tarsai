export const LAWYER_PASSWORD = "tavolalanera9936";
export const KEY = "szabadlabon-complaints-v1";
export function loadComplaints(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]") }catch{ return [] } }
export function saveComplaints(list){ localStorage.setItem(KEY, JSON.stringify(list)) }
