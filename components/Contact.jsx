"use client";
import React from 'react';
import { AiOutlineLinkedin, AiOutlineGithub, AiOutlineInstagram } from 'react-icons/ai';
import { FaAppStoreIos } from 'react-icons/fa';

const apps = [
    { name: "Bidua", desc: "Dua ve rüya tabiri", url: "https://apps.apple.com/tr/app/bidua-dua-ve-r%C3%BCya-tabiri/id6766884854" },
    { name: "Jinxly", desc: "Kötü şans günlüğü · AI karakterli sosyal uygulama", url: "https://apps.apple.com/tr/app/jinxly/id6767708857" },
    { name: "NeHarcadım", desc: "Harcama takibi", url: "https://apps.apple.com/tr/app/neharcad%C4%B1m/id6792763322" },
    { name: "Aboniko", desc: "Abonelik takibi", url: "https://apps.apple.com/tr/app/aboniko-abonelik-takip/id6759045978" },
];

const Contact = () => {
    return (
        <div className="w-full flex flex-col gap-6">
            {/* Social Grid */}
            <div className="grid grid-cols-3 gap-4">
                <a 
                    href="https://www.linkedin.com/in/muhammederaslan/" 
                    target="_blank"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-[24px] bg-white border border-slate-100 hover:border-[#0077B5]/30 hover:bg-[#0077B5]/5 transition-all group shadow-bentoShadow"
                >
                    <AiOutlineLinkedin className="text-3xl text-[#0077B5] group-hover:scale-110 transition-transform" />
                </a>
                <a 
                    href="https://github.com/Muhammedersln" 
                    target="_blank"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-[24px] bg-white border border-slate-100 hover:border-black/30 hover:bg-black/5 transition-all group shadow-bentoShadow"
                >
                    <AiOutlineGithub className="text-3xl text-black group-hover:scale-110 transition-transform" />
                </a>
                <a 
                    href="https://www.instagram.com/muhammed.ersln" 
                    target="_blank"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-[24px] bg-white border border-slate-100 hover:border-[#E4405F]/30 hover:bg-[#E4405F]/5 transition-all group shadow-bentoShadow"
                >
                    <AiOutlineInstagram className="text-3xl text-[#E4405F] group-hover:scale-110 transition-transform" />
                </a>
            </div>

            {/* Mobile Apps Card */}
            <div className="w-full bg-[#1C1C1E] rounded-bento p-6 border border-white/10 shadow-xl flex flex-col gap-4 relative overflow-hidden">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 blur-2xl absolute -right-2 -top-2" />
                <div className="w-16 h-16 rounded-full bg-purple-500/20 blur-2xl absolute -left-2 -bottom-2" />
                <div className="flex items-center gap-4 relative z-10">
                    <div className="p-3 rounded-2xl bg-white text-black shadow-lg">
                        <FaAppStoreIos className="text-2xl" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">App Store</span>
                        <span className="text-sm font-bold text-white">Yayındaki Uygulamalarım</span>
                    </div>
                </div>
                <div className="flex flex-col gap-2 relative z-10">
                    {apps.map((app) => (
                        <a
                            key={app.name}
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                        >
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">{app.name}</span>
                                <span className="text-[11px] text-white/50">{app.desc}</span>
                            </div>
                            <span className="text-xs font-bold text-white/30 group-hover:text-white/70 transition-colors">&rarr;</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Contact;
