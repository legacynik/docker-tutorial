
import React from 'react';

const Box = ({ title, children, color = 'bg-slate-700' }: { title: string, children?: React.ReactNode, color?: string }) => (
    <div className={`border border-slate-600 rounded-lg p-4 text-center ${color}`}>
        <h3 className="font-bold text-white text-sm md:text-base">{title}</h3>
        {children && <div className="mt-2 text-xs md:text-sm text-slate-300">{children}</div>}
    </div>
);

const Arrow = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-slate-500 mx-2 md:mx-4 shrink-0">
        <path d="M14 5L21 12M21 12L14 19M21 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const EvolutionDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-4">Evoluzione delle Infrastrutture</h4>
        <div className="flex items-center justify-center flex-wrap">
            <Box title="Server Fisico">1 App</Box>
            <Arrow />
            <Box title="Virtualizzazione">Più App, ma ogni VM ha il suo OS</Box>
            <Arrow />
            <Box title="Container" color="bg-blue-900/50">Più App, condividono l'OS dell'host</Box>
        </div>
    </div>
);

export const VmVsContainerDiagram: React.FC = () => (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-800 p-4 rounded-lg">
        {/* Containers */}
        <div className="border border-slate-700 p-4 rounded-lg">
            <h3 className="font-bold text-white text-center mb-2">Containers</h3>
            <div className="bg-slate-900 p-3 rounded-lg space-y-2">
                <div className="flex gap-2">
                    <div className="flex-1 bg-blue-500/30 p-3 rounded text-center text-xs">App A</div>
                    <div className="flex-1 bg-green-500/30 p-3 rounded text-center text-xs">App B</div>
                </div>
                <div className="bg-slate-700 p-3 rounded text-center text-sm font-semibold">Docker Engine</div>
                <div className="bg-slate-600 p-3 rounded text-center text-sm font-semibold">Host OS</div>
                <div className="bg-slate-500 p-3 rounded text-center text-sm font-semibold">Infrastruttura</div>
            </div>
        </div>
        {/* Virtual Machines */}
        <div className="border border-slate-700 p-4 rounded-lg">
            <h3 className="font-bold text-white text-center mb-2">Virtual Machines</h3>
            <div className="bg-slate-900 p-3 rounded-lg space-y-2">
                <div className="flex gap-2">
                    <div className="flex-1 bg-slate-700 p-2 rounded space-y-1">
                        <div className="bg-blue-500/30 p-2 rounded text-center text-xs">App A</div>
                        <div className="bg-orange-500/30 p-2 rounded text-center text-xs">Guest OS</div>
                    </div>
                    <div className="flex-1 bg-slate-700 p-2 rounded space-y-1">
                        <div className="bg-green-500/30 p-2 rounded text-center text-xs">App B</div>
                        <div className="bg-orange-500/30 p-2 rounded text-center text-xs">Guest OS</div>
                    </div>
                </div>
                <div className="bg-purple-500/30 p-3 rounded text-center text-sm font-semibold">Hypervisor</div>
                <div className="bg-slate-600 p-3 rounded text-center text-sm font-semibold">Host OS</div>
                <div className="bg-slate-500 p-3 rounded text-center text-sm font-semibold">Infrastruttura</div>
            </div>
        </div>
    </div>
);

export const BuildShipRunDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-4">Mantra di Docker</h4>
        <div className="flex items-center justify-around flex-wrap">
            <div className="text-center p-2">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-300"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg></div>
                <h3 className="font-bold text-white">Build</h3>
                <p className="text-xs text-slate-400">Costruisci</p>
            </div>
            <div className="text-center p-2">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-300"><path d="M5 18H3c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2h3.19M15 6h2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-3.19"></path><path d="M18 12h-5"></path><path d="M22 12h-2"></path><path d="M7 12H2"></path><path d="M12 18V6"></path></svg></div>
                <h3 className="font-bold text-white">Ship</h3>
                <p className="text-xs text-slate-400">Spedisci</p>
            </div>
            <div className="text-center p-2">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-300"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg></div>
                <h3 className="font-bold text-white">Run</h3>
                <p className="text-xs text-slate-400">Esegui</p>
            </div>
        </div>
    </div>
);

export const DockerEngineArchDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4 text-center">
        <h4 className="font-bold text-white mb-4">Architettura Docker Engine</h4>
        <div className="inline-block border border-slate-600 p-4 rounded-lg">
            <Box title="Docker Client" />
            <div className="my-2 text-slate-500 text-2xl">↕</div>
            <div className="border-2 border-dashed border-blue-500 p-4 rounded-lg">
                <h4 className="text-sm font-bold text-blue-300 mb-2">Docker Engine (Daemon)</h4>
                <div className="space-y-2">
                    <Box title="containerd" />
                    <Box title="runc" />
                </div>
            </div>
        </div>
    </div>
);

export const DockerEngineInteractionDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-4">Interazione Componenti Docker Engine</h4>
        <div className="space-y-2 text-sm">
            <div className="flex items-center"><span className="font-bold text-blue-300 w-8 h-8 flex items-center justify-center bg-blue-900 rounded-full mr-3">1</span><span><b>Docker Client</b> esegue il comando e lo converte per il Daemon.</span></div>
            <div className="h-6 border-l-2 border-slate-600 ml-4"></div>
            <div className="flex items-center"><span className="font-bold text-blue-300 w-8 h-8 flex items-center justify-center bg-blue-900 rounded-full mr-3">2</span><span><b>Docker Daemon</b> riceve il comando.</span></div>
            <div className="h-6 border-l-2 border-slate-600 ml-4"></div>
            <div className="flex items-center"><span className="font-bold text-blue-300 w-8 h-8 flex items-center justify-center bg-blue-900 rounded-full mr-3">3</span><span>Il Daemon chiama <b>containerd</b>.</span></div>
            <div className="h-6 border-l-2 border-slate-600 ml-4"></div>
            <div className="flex items-center"><span className="font-bold text-blue-300 w-8 h-8 flex items-center justify-center bg-blue-900 rounded-full mr-3">4</span><span><b>containerd</b> non crea direttamente il container, ma usa <b>runc</b>.</span></div>
            <div className="h-6 border-l-2 border-slate-600 ml-4"></div>
            <div className="flex items-center"><span className="font-bold text-blue-300 w-8 h-8 flex items-center justify-center bg-blue-900 rounded-full mr-3">5</span><span><b>runc</b> si interfaccia con il Kernel e crea il container.</span></div>
        </div>
    </div>
);

export const ImageLayersDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4 flex flex-col items-center">
        <h4 className="text-center font-bold text-white mb-4">Immagine Docker e i suoi Strati (Layers)</h4>
        <div className="relative w-64 h-64">
            <div className="absolute inset-0 border-2 border-blue-400 rounded-full flex items-center justify-center">
                <span className="font-bold text-white text-lg">Immagine</span>
            </div>
            <div className="absolute inset-4 border border-slate-500 rounded-full flex items-center justify-center text-sm text-slate-300">Strato 4 (App)</div>
            <div className="absolute inset-8 border border-slate-600 rounded-full flex items-center justify-center text-sm text-slate-400">Strato 3</div>
            <div className="absolute inset-12 border border-slate-700 rounded-full flex items-center justify-center text-sm text-slate-500">Strato 2</div>
            <div className="absolute inset-16 border border-slate-800 bg-slate-700 rounded-full flex items-center justify-center text-sm text-slate-400">Strato 1 (Base)</div>
        </div>
        <p className="text-center text-slate-400 mt-4 text-sm">Ogni strato è read-only e contribuisce all'immagine finale.</p>
    </div>
);

export const RegistryDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-4">Struttura di un Registro</h4>
        <div className="border-2 border-dashed border-blue-500 p-4 rounded-lg text-center">
            <h3 className="font-bold text-blue-300">Registro (es. Docker Hub)</h3>
            <div className="flex flex-col md:flex-row gap-4 mt-4 justify-center">
                <div className="border border-slate-600 p-3 rounded-lg bg-slate-700/50">
                    <h4 className="font-semibold text-white">Repository 1</h4>
                    <div className="mt-2 space-y-1 text-sm">
                        <div className="bg-slate-600 p-1 rounded">Immagine v1</div>
                        <div className="bg-slate-600 p-1 rounded">Immagine v2</div>
                    </div>
                </div>
                <div className="border border-slate-600 p-3 rounded-lg bg-slate-700/50">
                    <h4 className="font-semibold text-white">Repository 2</h4>
                    <div className="mt-2 space-y-1 text-sm">
                        <div className="bg-slate-600 p-1 rounded">Immagine A</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const KnowledgeGraphArchDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-6">Architettura della Guida Pratica</h4>
        <div className="relative border-2 border-dashed border-blue-500 p-8 rounded-lg text-center">
            <h3 className="absolute -top-4 left-4 bg-slate-800 px-2 font-bold text-blue-300">Cloud VM (es. Digital Ocean)</h3>
            
            <div className="flex flex-col md:flex-row justify-around items-center gap-4 flex-wrap">
                {/* Column 1: N8N */}
                <Box title="N8N" color="bg-purple-900/50">
                    Workflow Engine
                </Box>

                {/* Arrow */}
                <div className="text-slate-400 text-2xl font-mono text-center my-2 md:my-0">→</div>

                {/* Column 2: Graffiti + OpenAI */}
                <div className="flex flex-col items-center gap-2">
                    <Box title="OpenAI API" color="bg-green-900/50">
                        <span className="text-xs">(Esterno)</span>
                    </Box>
                    <div className="text-green-400 text-2xl font-mono">↕</div>
                    <Box title="Graffiti MCP" color="bg-yellow-900/50">
                        API Server
                    </Box>
                </div>

                {/* Arrow */}
                <div className="text-slate-400 text-2xl font-mono text-center my-2 md:my-0">→</div>

                {/* Column 3: Neo4j */}
                <Box title="Neo4j" color="bg-red-900/50">
                    Graph Database
                </Box>
            </div>
            <div className="absolute bottom-2 right-2 text-xs text-slate-500">Tutti i componenti sono dockerizzati</div>
        </div>
    </div>
);

export const CostBenefitCurvesDiagram: React.FC = () => (
    <div className="w-full p-4 bg-slate-800 rounded-lg my-4">
        <h4 className="text-center font-bold text-white mb-4">Curve Costo/Beneficio a 5 Anni</h4>
        <div className="relative h-64 w-full bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none">
                {/* Axes */}
                <line x1="10" y1="90" x2="190" y2="90" stroke="var(--border)" strokeWidth="0.5" />
                <line x1="10" y1="10" x2="10" y2="90" stroke="var(--border)" strokeWidth="0.5" />
                
                {/* Traditional Costs Curve */}
                <path d="M 10 70 Q 100 65, 190 60" stroke="#f87171" strokeWidth="1.5" fill="none" />
                
                {/* AI Costs Curve */}
                <path d="M 10 70 Q 100 40, 190 20" stroke="#60a5fa" strokeWidth="1.5" fill="none" />

                {/* Savings Area */}
                <path d="M 10 70 Q 100 65, 190 60 L 190 20 Q 100 40, 10 70 Z" fill="url(#savingsGradient)" />

                <defs>
                    <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" stopOpacity="0.1"/>
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.4"/>
                    </linearGradient>
                </defs>
            </svg>

            {/* Labels */}
            <div className="absolute top-1/4 left-1/2 text-green-300 text-sm font-bold -translate-x-1/2">Risparmi / ROI</div>
            <div className="absolute" style={{top: '55%', left: '85%'}}><span className="text-red-400 text-xs">Costi Tradizionali</span></div>
            <div className="absolute" style={{top: '15%', left: '85%'}}><span className="text-blue-400 text-xs">Costi AI</span></div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-400">Tempo (Anni)</div>
            <div className="absolute top-1/2 -left-2 -translate-y-1/2 -rotate-90 text-xs text-slate-400">Costi</div>
        </div>
    </div>
);
