
export type ContentItem =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; code: string; language?: string }
  | { type: 'diagram'; name: 'EvolutionDiagram' | 'VmVsContainerDiagram' | 'DockerEngineArchDiagram' | 'ImageLayersDiagram' | 'RegistryDiagram' | 'DockerEngineInteractionDiagram' | 'BuildShipRunDiagram' | 'KnowledgeGraphArchDiagram' | 'CostBenefitCurvesDiagram'; caption?: string }
  | { type: 'heading'; level: 2 | 3 | 4; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image_placeholder'; src: string; alt: string };

export interface Section {
  id: string;
  title: string;
  content: ContentItem[];
}

export interface Chapter {
  id: string;
  title: string;
  icon: string;
  sections: Section[];
}
