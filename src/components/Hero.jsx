import PlayLogo from "../assets/play.png";
import Dashboard from "../assets/Dashboard.png";
export const Hero = () => {
  return (
    <div className="mt-15 text-center">
      <p>Smart email campaign builder, made for Developers</p>
      <h1 className="mt-4 text-[48px] leading-14 font-bold tracking-tight">
        Make your{" "}
        <span className="via-primary to-primary bg-gradient-to-t from-[#fff_0%] bg-clip-text text-transparent">
          Resume
        </span>{" "}
        Based
        <br /> on Your{" "}
        <span className="via-primary to-primary bg-gradient-to-t from-[#fff_0%] bg-clip-text text-transparent">
          Specialization
        </span>
      </h1>
      <div className="mt-5 flex items-center justify-center gap-3 text-[14px]">
        <button className="bg-primary w-35 rounded-lg px-3 py-2 text-white">
          Build now
        </button>
        <button className="relative flex items-center gap-2 rounded-lg px-3 py-2 text-white">
          <img src={PlayLogo} alt="Play Button" className="h-[18px] w-[18px]" />
          Watch free demo
          <div className="absolute inset-x-0 bottom-0 h-[1px] border-none bg-black bg-gradient-to-r from-white via-purple-600 to-white"></div>
        </button>
      </div>
      <p className="mt-8 text-[13px] text-neutral-400">
        60 Days free trial<span className="mx-3">.</span>No credit card required
      </p>
      <div className="-mt-19 ">
        {/* mask-b-from-gray-950 */}
        <img src={Dashboard} alt="Dashboard Image" className=''/>
      </div>
    </div>
  );
};
