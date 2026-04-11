import React from "react";
import { PortConceptScene } from "./PortConceptScene";
import { TerminalConceptScene } from "./TerminalConceptScene";

export type Concept = "port" | "terminal";

type ConceptSceneProps = {
  concept: Concept;
};

export const ConceptScene: React.FC<ConceptSceneProps> = ({ concept }) => {
  if (concept === "terminal") return <TerminalConceptScene />;
  return <PortConceptScene />;
};

