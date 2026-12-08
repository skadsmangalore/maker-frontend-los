import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRoundPen,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  Landmark,
  ChevronDown,
  LogIn,
  FileText,
  Check,
} from "lucide-react";
import { getMakerBranches, loginMaker } from "./services/authApi";
import type { Branch } from "./types/authTypes";

function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [branch, setBranch] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isBranchesLoading, setIsBranchesLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [branchError, setBranchError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const loadBranches = async () => {
      try {
        setIsBranchesLoading(true);
        setBranchError("");
        const response = await getMakerBranches();
        if (isMounted) setBranches(response);
      } catch (error) {
        if (isMounted) {
          setBranchError(error instanceof Error ? error.message : "Unable to load branches.");
        }
      } finally {
        if (isMounted) setIsBranchesLoading(false);
      }
    };
    void loadBranches();
    return () => { isMounted = false; };
  }, []);

const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setErrorMessage("");
  setSuccessMessage("");
  setIsLoggingIn(true);

  try {
    const response = await loginMaker({
      userId: userId.trim(),
      password,
      branchId: branch,
    });

    if (!response.success) {
      throw new Error(response.message || "Login failed.");
    }

    localStorage.setItem("maker-token", response.token);
    localStorage.setItem("maker-user", JSON.stringify(response.user));

    setSuccessMessage(response.message);

    navigate("/dashboard", { replace: true });

  } catch (error) {
    setErrorMessage(
      error instanceof Error
        ? error.message
        : "Login failed. Please try again."
    );
  } finally {
    setIsLoggingIn(false);
  }
};

  const fieldClass = "flex h-[35px] w-full items-center overflow-hidden rounded-[17px] border border-[#d9e3f1] bg-white/90 shadow-[0_1px_2px_rgba(15,46,91,0.03)] transition focus-within:border-[#1685ed] focus-within:ring-4 focus-within:ring-blue-100/70";
  const iconBoxClass = "flex h-[35px] w-[70px] shrink-0 items-center justify-center bg-[#eff5fd] text-[#0751a2]";

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_51%_48%,#ffffff_0%,#f8fbff_48%,#e9f2ff_100%)] px-4 py-12 sm:px-8">
      {/* Decorative blue corner ribbons */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[15%] -top-[31%] h-[46%] w-[70%] -rotate-[17deg] rounded-[0_0_55%_35%] bg-gradient-to-br from-[#0750a7] via-[#1268c2] to-[#8db9ed] shadow-[0_12px_28px_rgba(18,88,170,0.12)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-[18%] -top-[25%] h-[37%] w-[74%] -rotate-[17deg] rounded-[0_0_55%_35%] border-b-[18px] border-white/80" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[37%] -right-[13%] h-[54%] w-[72%] rotate-[-17deg] rounded-[55%_35%_0_0] bg-gradient-to-tr from-[#074596] via-[#0969c9] to-[#9fc5f3] shadow-[0_-12px_28px_rgba(18,88,170,0.10)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[31%] -right-[17%] h-[45%] w-[76%] rotate-[-17deg] rounded-[55%_35%_0_0] border-t-[18px] border-white/80" />

      {/* Faint loan illustration */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[19%] left-[4%] hidden items-end gap-3 text-[#8db7ef]/40 xl:flex">
        <div className="relative flex h-48 w-40 -rotate-3 flex-col rounded-xl border-[7px] border-current bg-white/20 p-5 shadow-sm">
          <FileText size={45} strokeWidth={1.7} />
          <span className="mt-2 text-2xl font-bold tracking-wide">LOAN</span>
          <span className="mt-3 h-2 w-full rounded bg-current" />
          <span className="mt-2 h-2 w-4/5 rounded bg-current" />
          <span className="mt-2 h-2 w-3/4 rounded bg-current" />
          <span className="mt-2 h-2 w-1/2 rounded bg-current" />
          <div className="absolute -bottom-5 -right-14 flex h-20 w-20 items-center justify-center rounded-full bg-[#83b2ef]/40 text-white"><Check size={45} strokeWidth={3} /></div>
        </div>
        <div className="mb-0 flex items-end gap-2">
          {[74, 52, 35].map((height, i) => <div key={height} className="flex flex-col-reverse" style={{ height }}><div className="h-3 w-12 rounded-[50%] border-2 border-current bg-[#a8c9f3]/40" /><div className="w-12 border-x-2 border-current bg-[#a8c9f3]/35" style={{ height: height - 12 }} /><div className="h-3 w-12 rounded-[50%] border-2 border-current bg-[#a8c9f3]/40" /></div>)}
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-[5%] top-[26%] hidden text-[#91b9eb]/35 xl:block ">
        <Landmark size={250} strokeWidth={1.5} />
      </div>

      <section className="relative z-10 w-full max-w-[450px] pt-7">
        <div className="absolute -top-[30px] left-1/2 z-20 flex h-[90px] w-[90px] -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#1385f4] to-[#064798] shadow-[0_12px_24px_rgba(5,70,147,0.25)] ring-[7px] ring-white/70">
          <UserRoundPen size={65} strokeWidth={2.3} className="text-white" />
        </div>

        <div className="rounded-[34px] border-t-[5px] border-[#168bff] bg-white/95 p-12 shadow-[0_22px_55px_rgba(28,79,142,0.24)] sm:px-[52px]">
          <header className="text-center">
            <h1 className="font-bold leading-tight tracking-[-0.03em] text-[#102f61] sm:text-2xl">Maker Login</h1>
            <p className="mt-2 text-base text-[#586b89]">Create &amp; Process Loan Applications</p>
            <div className="mt-3 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#b9cde8] to-[#b9cde8]" />
              <span className="h-[11px] w-[11px] rounded-full bg-[#1685ed] shadow-[0_0_0_4px_white]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#b9cde8] to-[#b9cde8]" />
            </div>
          </header>

          <form onSubmit={handleLogin} className="mt-6 space-y-[17px]">
            <label className={fieldClass}>
              <span className={iconBoxClass}><UserRound size={20} strokeWidth={2.2} /></span>
              <input type="text" placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent px-6 text-[17px] text-slate-800 outline-none placeholder:text-[#65748d] sm:text-[23px]" autoComplete="username" required />
            </label>

            <label className={fieldClass}>
              <span className={iconBoxClass}><LockKeyhole size={20} strokeWidth={2.2} /></span>
              <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent px-6 text-[17px] text-slate-800 outline-none placeholder:text-[#65748d] sm:text-[23px]" autoComplete="current-password" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="flex h-full items-center px-5 text-[#7b8ca5] transition hover:text-[#0755ad]" aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </label>

            <label className={fieldClass}>
              <span className={iconBoxClass}><Landmark size={20} strokeWidth={2.2} /></span>
              <select value={branch} onChange={(e) => setBranch(e.target.value)} disabled={isBranchesLoading || branches.length === 0} className="h-full min-w-0 flex-1 appearance-none bg-transparent px-6 text-[17px] text-[#586b89] outline-none disabled:cursor-not-allowed sm:text-[23px]" required>
                <option value="" disabled>{isBranchesLoading ? "Loading branches..." : "Select Branch"}</option>
                {branches.map((item) => <option key={item.id} value={item.id}>{item.branchName}</option>)}
              </select>
              <ChevronDown size={20} className="mr-5 shrink-0 text-[#7185a3]" />
            </label>

            {branchError && <p role="alert" className="text-center text-sm text-red-600">{branchError}</p>}
            {errorMessage && <p role="alert" className="text-center text-sm text-red-600">{errorMessage}</p>}
            {successMessage && <p role="status" className="text-center text-sm text-green-700">{successMessage}</p>}

            <button type="submit" disabled={isLoggingIn || isBranchesLoading || branches.length === 0} className="flex h-[40px] w-full items-center justify-center gap-5 rounded-[17px] bg-gradient-to-r from-[#0876df] to-[#0750ad] text-[22px] font-semibold text-white shadow-[0_12px_20px_rgba(4,81,171,0.24)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:text-[28px]">
              <LogIn size={18} strokeWidth={2.2} />
              {isLoggingIn ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-[#536783]">
            <button type="button" className="transition hover:text-[#0869cc] hover:underline" onClick={() => console.log("Forgot Password clicked")}>
              Forgot Password? Please <span className="text-[#006de0] underline underline-offset-2">contact Admin.</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
