// components/PopularEducationalHubs.js
import React from 'react';

const EducationalHubs = () => {
  const hubs = [
    { name: 'Delhi NCR', details: '1,200+ Colleges ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â¢ Central Hub', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3YO2J0EnJQ6AnYe3PPw1fNNmNUV_mpZdwaSD3uxzSf9w9HkF1FYVnPWoSuVJAP3-4vvKtdIKIzQkxrUSUbdZhW4CMQmOkN-k8ZpBdl-C3K4lsz7v5unyJkptSWLpsn5YUhHcOfffTJQry0hOnspPmg2FJbog1dHC-1g08u-nnkjZhaGfd5Q-BY-zjMOhBhKhJc720_I3JmEDJNcnnVFLfJnFybiZMwfWk5wxEvNBJIvt46En74R2SNBbn4VlTWTpqwr_z05_s52I' },
    { name: 'Mumbai', details: '800+ Colleges', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt1VsZ_e2HkBpxb4ZCWch9RTmUDZPm646TtT2617tOQbIS1PB3VfJ8FRegay1UShBT4qQZ5uU8EZgyTvp8viMlsXr4pKPVwz-jAvU4JNw8D7trJTL39b8JkIk2h58L9uwdoTHz1D-93YmJd6egpf7U2AakNXw00QYZZG9wNP5uyP6gs4Rkt_bYa2IViNeR-MQCW3SFGMdDNhHu0syVKZeuTj8FobOyk7NPN65F8HZrlSUA0OBEGOW_VX0k50uzyq8EltvH76MExIw' },
    { name: 'Bangalore', details: '950+ Colleges', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiTxbSS-nomCjZCbi2hWR_uEFzjvbBlmHl9UTmS3npBBAHUTfWQmJ54YU391NhZGUMcl3rwCKUns9ZZOM_TWowGO8w0IJYD_5KosUuXIbustoBgSNnL86UJXcihbxwUIc4PxrgZpSpNHZQUb9Mwoa5CGjNCki1RwbLnjUjFVV9L9Fis4EodP4Gwt0LoZG_DK0IlEOx_8mjNKn4OG_PdepRuunqopKS_Pxoa_e9PGnROL4DK0zQxZj6r2oloAmXfuignVY_Bro9FtI' },
    { name: 'Pune', details: '500+ Top Institutes', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpzXn-KtqfcPx-V5basJDrMct7DCqlqSMpkfQa2WPE1Ym4RxShyzbirZ4WqhmN1Y8ewLmQVPYKUcvljBvg2wVp2x0PL_dw-GwTb6Sx-sKq_iJpH0qGAaGzrL-S6RNjb6K8PAXsTt2EdphVo9eHxF7i7hGo-0rOHcSHXiaI3WncN2uSsrBLUr4igENkv2vYUUSlg7wkA4V9TWF0ExI_WlYVHyWgyqrgogUc0uNRc89W8pr1KsXkWM5M8YpzNnzOTRz04nchyYx7ENc' },
  ];

  return (
    <section className="py-8 max-w-7xl mx-auto px-6 transition-all duration-700 ease-out">
      <h2 className="font-display text-[36px] md:text-[42px] py-10 font-semibold leading-tight" style={{ color: '#14213D' }}>
        Popular Educational Hubs
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
        <div className="relative rounded-3xl overflow-hidden group cursor-pointer h-full">
          <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${hubs[0].image}')` }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-bold text-white mb-1">{hubs[0].name}</h3>
            <p className="text-base text-white/80">{hubs[0].details}</p>
          </div>
        </div>
        
        <div className="grid grid-rows-2 gap-6 h-full">
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${hubs[1].image}')` }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <h3 className="text-xl font-bold text-white mb-1">{hubs[1].name}</h3>
              <p className="text-xs text-white/80">{hubs[1].details}</p>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${hubs[2].image}')` }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <h3 className="text-xl font-bold text-white mb-1">{hubs[2].name}</h3>
              <p className="text-xs text-white/80">{hubs[2].details}</p>
            </div>
          </div>
        </div>
        
        <div className="relative rounded-3xl overflow-hidden group cursor-pointer h-full hidden md:block">
          <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${hubs[3].image}')` }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-bold text-white mb-1">{hubs[3].name}</h3>
            <p className="text-base text-white/80">{hubs[3].details}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationalHubs;