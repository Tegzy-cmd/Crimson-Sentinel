
'use client';

import type { CrimeReport, CitizenProfile } from "@/lib/types";
import { useEffect, useState, useRef, useCallback } from "react";
import ForceGraph2D, { ForceGraphMethods, NodeObject, LinkObject } from 'react-force-graph-2d';
import { motion, AnimatePresence } from "framer-motion";
import { DecryptingAnimation } from "../records/decrypting-animation";

// Define Node and Link types
interface GraphNode extends NodeObject {
    id: string;
    name: string;
    type: 'crime' | 'suspect' | 'location' | 'evidence';
    details?: string;
}

interface GraphLink extends LinkObject {
    source: string;
    target: string;
    type: 'suspect_of' | 'located_at' | 'evidence_for';
}

interface GraphData {
    nodes: GraphNode[];
    links: GraphLink[];
}

type CorrelationMapProps = {
    reports: CrimeReport[];
    profiles: CitizenProfile[];
}

export function CorrelationMap({ reports, profiles }: CorrelationMapProps) {
    const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
    const [highlightNodes, setHighlightNodes] = useState(new Set());
    const [highlightLinks, setHighlightLinks] = useState(new Set());
    const [isLoading, setIsLoading] = useState(true);
    const [showLabels, setShowLabels] = useState(false);
    
    const fgRef = useRef<ForceGraphMethods>();

    useEffect(() => {
        const nodes: GraphNode[] = [];
        const links: GraphLink[] = [];

        const nodeSet = new Set();

        reports.forEach(report => {
            // Crime Node
            if (!nodeSet.has(report.caseId)) {
                nodes.push({
                    id: report.caseId,
                    name: report.caseId,
                    type: 'crime',
                    details: report.crimeType,
                });
                nodeSet.add(report.caseId);
            }
            
            // Location Node
            if (!nodeSet.has(report.city)) {
                nodes.push({ id: report.city, name: report.city, type: 'location' });
                nodeSet.add(report.city);
            }
            links.push({ source: report.caseId, target: report.city, type: 'located_at' });

            // Suspect Nodes & Links
            report.suspects.forEach(suspectId => {
                const profile = profiles.find(p => p.profileId === suspectId);
                const suspectName = profile ? profile.name : "Unknown Suspect";
                if (!nodeSet.has(suspectId)) {
                    nodes.push({ id: suspectId, name: suspectName, type: 'suspect' });
                    nodeSet.add(suspectId);
                }
                links.push({ source: suspectId, target: report.caseId, type: 'suspect_of' });
            });

            // Evidence Nodes & Links
            report.evidence.forEach(ev => {
                if (!nodeSet.has(ev.id)) {
                    nodes.push({ id: ev.id, name: ev.name, type: 'evidence', details: "File" });
                    nodeSet.add(ev.id);
                }
                links.push({ source: ev.id, target: report.caseId, type: 'evidence_for' });
            });
        });

        setGraphData({ nodes, links });

        // Decrypting animation sequence
        const timer = setTimeout(() => {
            setIsLoading(false);
            setTimeout(() => {
                setShowLabels(true);
                fgRef.current?.zoomToFit(400, 100);
            }, 500);
        }, 10000);

        return () => clearTimeout(timer);
    }, [reports, profiles]);
    
    const handleNodeHover = useCallback((node: GraphNode | null) => {
        const newHighlightNodes = new Set();
        const newHighlightLinks = new Set();

        if (node) {
            newHighlightNodes.add(node.id);
            graphData.links.forEach(link => {
                if (link.source === node.id || (link.source as GraphNode).id === node.id) {
                    newHighlightLinks.add(link);
                    newHighlightNodes.add((link.target as GraphNode).id);
                }
                if (link.target === node.id || (link.target as GraphNode).id === node.id) {
                    newHighlightLinks.add(link);
                    newHighlightNodes.add((link.source as GraphNode).id);
                }
            });
        }

        setHighlightNodes(newHighlightNodes);
        setHighlightLinks(newHighlightLinks);
    }, [graphData.links]);


    const drawNode = useCallback((node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
        const label = node.name;
        const fontSize = 12 / globalScale;
        ctx.font = `${fontSize}px Sans-Serif`;

        const isHighlighted = highlightNodes.has(node.id);
        const size = isHighlighted ? 10 : 6;

        ctx.beginPath();
        switch (node.type) {
            case 'crime':
                ctx.fillStyle = isHighlighted ? 'rgba(220, 38, 38, 1)' : 'rgba(220, 38, 38, 0.8)'; // Red
                ctx.arc(node.x!, node.y!, size, 0, 2 * Math.PI, false);
                break;
            case 'suspect':
                ctx.fillStyle = isHighlighted ? 'rgba(59, 130, 246, 1)' : 'rgba(59, 130, 246, 0.8)'; // Blue
                // Draw hexagon
                for (let i = 0; i < 6; i++) {
                    ctx.lineTo(node.x! + size * Math.cos(i * Math.PI / 3), node.y! + size * Math.sin(i * Math.PI / 3));
                }
                ctx.closePath();
                break;
            case 'location':
                ctx.fillStyle = isHighlighted ? 'rgba(34, 197, 94, 1)' : 'rgba(34, 197, 94, 0.8)'; // Green
                ctx.rect(node.x! - size / 2, node.y! - size / 2, size, size);
                break;
            case 'evidence':
                ctx.fillStyle = isHighlighted ? 'rgba(234, 179, 8, 1)' : 'rgba(234, 179, 8, 0.8)'; // Yellow
                // Draw diamond
                ctx.moveTo(node.x!, node.y! - size);
                ctx.lineTo(node.x! + size, node.y!);
                ctx.lineTo(node.x!, node.y! + size);
                ctx.lineTo(node.x! - size, node.y!);
                ctx.closePath();
                break;
        }
        ctx.fill();

        if (isHighlighted) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = ctx.fillStyle;
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        if (showLabels) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillText(label, node.x!, node.y! + size + 8);
            if (node.details) {
                ctx.font = `${10 / globalScale}px Sans-Serif`;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
                ctx.fillText(`(${node.details})`, node.x!, node.y! + size + 20);
            }
        }
    }, [highlightNodes, showLabels]);


    const drawLink = useCallback((link: GraphLink, ctx: CanvasRenderingContext2D) => {
        const isHighlighted = highlightLinks.has(link);
        ctx.lineWidth = isHighlighted ? 2 : 1;
        
        switch (link.type) {
            case 'suspect_of':
                ctx.strokeStyle = isHighlighted ? 'rgba(220, 38, 38, 1)' : 'rgba(220, 38, 38, 0.6)'; // Red
                ctx.setLineDash([]);
                break;
            case 'located_at':
                ctx.strokeStyle = isHighlighted ? 'rgba(34, 197, 94, 1)' : 'rgba(34, 197, 94, 0.6)'; // Green
                ctx.setLineDash([2, 2]);
                break;
            case 'evidence_for':
                ctx.strokeStyle = isHighlighted ? 'rgba(234, 179, 8, 1)' : 'rgba(234, 179, 8, 0.6)'; // Yellow
                ctx.setLineDash([]); // curved line is handled by the graph engine
                break;
        }
    }, [highlightLinks]);

    return (
        <div className="relative w-full h-full bg-background rounded-lg border border-border overflow-hidden">
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        className="absolute inset-0 z-10"
                        exit={{ opacity: 0, transition: { duration: 0.5 } }}
                    >
                        <DecryptingAnimation />
                    </motion.div>
                )}
            </AnimatePresence>
            {!isLoading && (
                 <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.0 }}
                    className="w-full h-full"
                >
                    <ForceGraph2D
                        ref={fgRef}
                        graphData={graphData}
                        nodeCanvasObject={drawNode}
                        linkCanvasObject={drawLink}
                        linkCurvature={link => link.type === 'evidence_for' ? 0.3 : 0}
                        onNodeHover={handleNodeHover as (node: NodeObject, previousNode: NodeObject | null) => void}
                        backgroundColor="transparent"
                        cooldownTicks={100}
                        onEngineStop={() => fgRef.current?.zoomToFit(400, 100)}
                    />
                </motion.div>
            )}
        </div>
    );
}
