import React from 'react';

const LOGOS = {
  DHL: "https://dynl.mktgcdn.com/p/v4tFTmpHW75Pba8uGJpF6J_6qtiqaqCIvA4Bd4cfWNI/1900x1900.jpg",
  VISA: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/512px-Visa_Inc._logo.svg.png",
  MTN: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqLsE_6AbLS9-8hiM9K_jcJGXmUQd_81WyXQ&s",
  SPEEDAF: "https://media.licdn.com/dms/image/v2/C511BAQEGEi1Oq51enQ/company-background_10000/company-background_10000/0/1584492182364/speedaf_kenya_cover?e=2147483647&v=beta&t=qHSHXTxrLfiLf-qp5iaOEQxYzPeQNXjDkYAkSyVnqY4",
  GHANAPOST: "https://www.ghanapost.com.gh/icon.ico?a20129b23a785e9c",
  GOOGLE: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq_S1I-kRo8EmqBe0MSfTSRdtAflozeeDoBQ&s"
};

const Partners: React.FC = () => {
  return (
    <section className="py-12 bg-white dark:bg-koliko-surface-100 border-t border-gray-200 dark:border-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="w-full md:w-1/2">
            <h3 className="text-gray-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-6 text-center md:text-left">Trusted Delivery Partners</h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-8 items-center">
               <img src={LOGOS.DHL} alt="DHL" className="h-10 w-auto object-contain  rounded-sm" />
               <img src={LOGOS.SPEEDAF} alt="Speedaf" className="h-10 w-auto object-contain  rounded-sm" />
               <img src={LOGOS.GHANAPOST} alt="Ghana Post" className="h-10 w-auto object-contain rounded-sm" />
            </div>
          </div>

          <div className="w-px h-16 bg-gray-200 dark:bg-gray-800 hidden md:block"></div>

          <div className="w-full md:w-1/2">
            <h3 className="text-gray-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-6 text-center md:text-right">Secure Payments</h3>
            <div className="flex flex-wrap justify-center md:justify-end gap-8 items-center">
                <img src={LOGOS.VISA} alt="Visa" className="h-8 w-auto object-contain" />
                <img src={LOGOS.MTN} alt="MTN MoMo" className="h-8 w-auto object-contain  rounded-md" />
                <img src={LOGOS.GOOGLE} alt="Google Pay" className="h-8 w-auto object-contain mix-blend-multiply rounded-sm" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Partners;