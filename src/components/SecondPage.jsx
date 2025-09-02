import { IconCircleCheck } from '@tabler/icons-react';

export const SecondPage = () => {
  const pageData = [
    {
      label: "Unlimited Components:",
      data: "Clarity gives you the blocks & components you need to create a website.",
    },
    {
      label: "Build Website:",
      data: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
    },
    {
      label: "Easy Analytics:",
      data: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
    },
    {
      label: "Release Fast:",
      data: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
    },
  ];
  return (
    <div className="w-full flex flex-col items-center mt-20 ">
      <p className="text-primary font-bold">Say hello to Landingfolio</p>
      <h1 className="text-5xl max-w-2xl text-center py-10 font-bold">Unlimited options give you the ultimate flexibility</h1>
      <div className="grid grid-cols-2 max-w-3xl text-sm gap-5">
        {pageData.map((datas, idx)=>(
            <div className='rounded-2xl px-5 py-6 flex  gap-3 relative shadow-[0_3px_10px_0_rgb(229,229,229)]'>
                <IconCircleCheck className='-translate-y-3 size-[50px] text-primary'/> 
                <p className="" key={datas.label}> <span className="font-bold">{datas.label} </span>{datas.data}</p>
            </div>
        )
        )}
        
      </div>
      
    </div>
  );
};
