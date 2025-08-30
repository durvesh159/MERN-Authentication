import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const [form,setForm] = useState({name:"",email:"",password:""});
  const [err,setErr] = useState("");
  const navigate = useNavigate();

  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await signup(form);
      if(res.data.user.role==="admin") navigate("/admin");
      else navigate("/user");
    }catch(error){
      setErr(error.response?.data?.message || "Signup failed");
    }
  }

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Signup</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <div className="mb-3"><label>Name</label>
          <input type="text" className="form-control" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        </div>
        <div className="mb-3"><label>Email</label>
          <input type="email" className="form-control" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        </div>
        <div className="mb-3"><label>Password</label>
          <input type="password" className="form-control" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        </div>
        <button className="btn btn-primary">Signup</button>
      </form>
    </div>
  );
}
