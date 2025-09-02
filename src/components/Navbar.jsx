import Logo from "../assets/Logo.png";
export const Navbar = () => {
  const links = [
    {
      label: "Features",
      href: "/features",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
    {
      label: "Automation",
      href: "/automation",
    },
  ]; 

  return (
    <div className="w-3/4 h-15 bg-neutral-200 m-auto rounded-2xl flex items-center justify-between py-4 px-5 text-sm">
      <img src={Logo} alt="Logo" className="w-[90px] h-[20px]"/>
      <div className="flex items-center justify-center gap-10 ">
        {links.map((link, idx) => {
            return(
                <a href={link.href} key={idx}>
                    <p >{link.label}</p>
                </a>
            )
        })}
      </div>
      <div className="flex flex-row gap-8">
        <button className=" ">Login</button>
        <button className="bg-primary py-2 px-3 rounded-lg text-white">Sign up</button>
      </div>
    </div>
  );
};
