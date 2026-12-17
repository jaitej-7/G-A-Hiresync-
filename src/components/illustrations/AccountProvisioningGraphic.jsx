import { motion } from "framer-motion";
export const AccountProvisioningGraphic = () => {
  return <div className="w-full h-full min-h-[400px] flex items-center justify-center p-8 bg-[#f5f6f4] rounded-3xl relative overflow-hidden"><div className="flex flex-col gap-6 w-full max-w-[400px] z-10"><motion.div
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 flex justify-between items-center"
  ><div><h4 className="font-bold text-neutral-900">Admin Hours Recovered</h4><p className="text-sm text-neutral-500">Manual account setups bypassed</p></div><div className="bg-green-50 text-green-700 text-sm font-bold px-3 py-1.5 rounded-full">
                        +124 hrs
                    </div></motion.div><motion.div
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 }}
    className="bg-[#1a1728] rounded-3xl p-6 flex items-center justify-between shadow-2xl"
  ><div><div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Systems of Record</div><div className="text-3xl font-bold text-white">One</div></div><div className="w-px h-12 bg-white/10 mx-4" /><div><div className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Data Reconciliation</div><div className="text-3xl font-bold text-white">0 hrs</div></div></motion.div></div></div>;
};
