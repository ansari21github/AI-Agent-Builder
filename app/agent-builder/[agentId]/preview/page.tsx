"use client"
import React, { useEffect, useState } from 'react'
import Header from '../../_components/Header'
import { useConvex, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useParams } from 'next/navigation';
import { Agent } from '@/types/AgentType';
import { nodeTypes } from '../page';
import { ReactFlow , Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import axios from 'axios'
import { Button } from '@/components/ui/button';
import { RefreshCcwIcon } from 'lucide-react';
import ChatUi from './_components/ChatUi';
import PublishCodeDialog from './_components/PublishCodeDialog';

function PreviewAgent() {

  const convex=useConvex();
  const {agentId}=useParams();
  const [agentDetail, setAgentDetail] = React.useState<Agent>();
  const [flowConfig, setFlowConfig] = React.useState<any>(null);
  const [loading,setLoading]=useState(false);
  const updateAgentToolConfig=useMutation(api.agent.UpdateAgentToolConfig);
  const [conversationId,setConversationId]=useState<string|null>(null);
  const [openDialog,setOpenDialog] = useState(false);
  useEffect(()=>{
            GetAgentDetail();
      },[])
  
      const GetAgentDetail=async()=>{
          const result=await convex.query(api.agent.GetAgentById,{
              agentId:agentId as string
          })
          setAgentDetail(result);

          //get Conversation ID if not present
          const conversationIdResult=await axios.get('/api/agent-chat');
          console.log(conversationIdResult.data);
          setConversationId(conversationIdResult.data);
      }

useEffect(() => {
  if(agentDetail){
    GenerateWorkflow();
  }
}, [agentDetail])

const GenerateWorkflow = () => {
  const edgeMap = agentDetail?.edges?.reduce((acc: any, edge: any) => {
   if(!acc[edge.source]) acc[edge.source] = [];
   acc[edge.source].push(edge);
   return acc;
  }, {});

  const flow = agentDetail?.nodes?.map((node: any) => {
  const connectedEdges = edgeMap[node.id] || [];
 let next: any = null;

 switch (node.type) {
  // conditional branching
  case "IfElseNode":{
     const ifEdge = connectedEdges.find((e: any) => e.sourceHandle === "if");
     const elseEdge = connectedEdges.find((e: any) => e.sourceHandle === "else")

     next = {
      if: ifEdge?.target || null,
      else: elseEdge?.target || null
     };
     break;
  }

  case "AgentNode": {
    if(connectedEdges.length === 1){
      next = connectedEdges[0].target;
    } else if (connectedEdges.length > 1){
      next = connectedEdges.map((e: any) => e.target);
    }
    break;
  }

  //API Call Node
  case "ApiNode": {
    if (connectedEdges.length === 1){
       next = connectedEdges[0].target;
    }
    break;
  }

  // User Approval Node (manual checkpoint)
  case "UserApprovalNode": {
    if(connectedEdges.length === 1) {
      next = connectedEdges[0].target;
    }
    break;
  }

  // Start Node
  case "StartNode": {
    if (connectedEdges.length === 1) {
         next = connectedEdges[0].target
    }
    break;
  }

  case "EndNode": {
    next = null;
    break;
  }

  // Default handling
  default: {
    if (connectedEdges.length === 1) {
      next = connectedEdges[0].target;
    } else if (connectedEdges.length > 1){
        next = connectedEdges.map((e: any) => e.target);
    }
    break;
  }
 }

 return {
  id: node.id,
  type: node.type,
  label: node.data?.label || node.type,
  settings: node.data?.settings || {},
  next,
 }
});

//Identify start Node
const startNode = agentDetail?.nodes?.find((n: any) => n.type === "StartNode");

// Final Config
const config = {
  startNode: startNode?.id || null,
  flow,
};

setFlowConfig(config);

console.log("Generated Workflow Config:", JSON.stringify(config));
}
 
const GenerateAgentToolConfig = async () => {
  setLoading(true);
const result = await axios.post('/api/generate-agent-tool-config',{
      jsonConfig : flowConfig
})
console.log(result.data);
//Update to our DB

await updateAgentToolConfig({
  id: agentDetail?._id as any,
  agentToolConfig: result.data
})
  GetAgentDetail();
  setLoading(false);

}

const OnPublish=()=>{
  setOpenDialog(true);
}

  return (
    <div>
      <Header previewHeader={true} agentDetail={agentDetail}
      onPublish={OnPublish}
      />
      <div className='grid grid-cols-4 gap-8'>
      <div className='col-span-3 p-5 border rounded-2xl m-5'>
        <h2>Preview</h2>
      <div style={{ width: '100%', height: '80vh', backgroundColor: '#f8f8f8', borderRadius: 20 }}>
      <ReactFlow
        nodes={agentDetail?.nodes || []}
        edges={agentDetail?.edges || []}
        fitView
        nodeTypes={nodeTypes}
        draggable={false}
      >
        {/* @ts-ignore */}
                {/* <Background variant='dots' gap={12} size={1}/> */}
      </ReactFlow>
      </div>
      </div>
      <div className='col-span-1 border rounded-2xl m-5 p-5'>
          {!agentDetail?.agentToolConfig ? <div className='flex items-center justify-center h-full'>
          <Button onClick={GenerateAgentToolConfig}
          disabled={loading}
          > <RefreshCcwIcon className={`${loading&&'animate-spin'}`}/> Reboot Agent</Button>
          </div> : <ChatUi GenerateAgentToolConfig={GenerateAgentToolConfig} loading={loading}
          agentDetail={agentDetail}
          conversationId={conversationId}
          />}   
      </div>
      </div>

      <PublishCodeDialog openDialog={openDialog} setOpenDialog = {setOpenDialog}/>
    </div>
  )
}

export default PreviewAgent
