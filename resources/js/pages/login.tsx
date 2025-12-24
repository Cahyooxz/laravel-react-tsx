import { asset } from '@/utils/asset';
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import { toast } from "react-hot-toast";
import {Eye, EyeOff} from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorLogin, setErrorLogin] = useState(false);
  const [EyeSet, setEye] = useState(false);
  const navigate = useNavigate();
  

    const submit = async (e) => {
    e.preventDefault();
    setLoading(true); // mulai loading
    try {
      const res = await api.post("/api/login", { email, password });
      localStorage.setItem("token", res.data.access_token);
      // optional delay biar animasi terlihat
      setTimeout(() => {
        // navigate("/posts");
        toast.success('Berhasil!');
      }, 500);
    } catch (err) {
      setLoading(false);
      setErrorLogin(true);
      alert("Login gagal: " + (err.response?.data?.error || err.message));
    }
  };

return (
  <div className="w-screen h-screen flex justify-center items-center md:flex-row flex-col gap-10">
      <div className="flex flex-row justify-center md:w-1/2">
        <img src={asset('assets/dashboard.png')} width={300}/>
      </div>
      <div className="w-screen h-screen flex flex-row justify-center items-center md:w-1/2">
        <Card className='w-full max-w-sm p-6 shadow-lg sm:w-full'>
          <h2 className="text-xl font-bold mb-6 text-center">Login</h2>
            <form onSubmit={submit} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="mb-2">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="mb-2">Password</Label>
                 <div className="relative">
                        <Input
                          id="password"
                          type={EyeSet ? "text" : "password"}
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="pr-10"
                        />

                        <button
                          type="button"
                          onClick={() => setEye(!EyeSet)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {EyeSet ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>           
                </div>
                <Button
                  type="submit"
                  className="w-full mt-2 bg-purple-950 text-white hover:bg-purple-900 hover:text-amber-50"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                      Loading...
                    </span>
                  ) : (
                    "Login"
                  )}
                </Button>
              </form>
        </Card>
      
      </div>
  </div>
)
}
