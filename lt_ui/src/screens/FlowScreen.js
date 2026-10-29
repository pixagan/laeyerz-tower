// Copyright 2026 Pixagan Technologies
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import React , {useEffect, useState, useCallback, act } from 'react'

import { Row, Col, Button, ListGroup, InputGroup, Card, Form, Badge } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'

import { CirclePlus } from 'lucide-react'

import axios from 'axios'

import { SendHorizontal } from 'lucide-react'

import { useParams, useNavigate } from 'react-router-dom'



export const FlowScreen = ({match, history}) => {

    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    

    const [viewMode, setViewMode] = useState('flow')
 
    const [flowTitle, setFlowTitle] = useState("Flow i")
    const [flows, setFlows] = useState([])
    const [selectedFlowId, setSelectedFlowId] = useState(null)
    const [selectedFlow, setSelectedFlow] = useState(null)

    const [viewVariants, setViewVariants] = useState(false)
    const [variants, setVariants] = useState([])
 

    

    const loadFlows = async () => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/flows`, config)
        console.log(response.data)
        setFlows(response.data.flows)

       
      
    }

    const selectFlow = async(flow_id) => {
        console.log("Selecting flow: ", flow_id)

        setSelectedFlowId(flow_id)

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/flows/${flow_id}`, config)
        console.log(response.data)
        setSelectedFlow(response.data.flow)
        
    }

    const loadFlowVariants = async(flow_id) => {

        setViewVariants(true)
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const response = await axios.get(`/api/flows/variants/${flow_id}`, config)
        console.log(response.data)
        setVariants(response.data.variants)
    }

   

    


    useEffect(() => {
        loadFlows()
    
    }, [])

   

    return(



        <div style={{padding:'10px', marginTop:'0px', minHeight:'110vh'}}>

            <p className="h3">Flows</p>
            


            <Row>
                <Col xs={3} style={{backgroundColor:'white', maxHeight:'100vh', overflow:'scroll'}}>
                    <ListGroup>
                        {flows && flows.map((flow) => (
                            <ListGroup.Item key={flow._id} onClick={()=>selectFlow(flow._id)}>
                                <p className="h5">{flow.flow_name}</p>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                
                </Col>
                <Col xs={9} style={{backgroundColor:'white', minHeight:'100vh', maxHeight:'100vh', overflow:'scroll'}}>
                
                  {selectedFlow && (
                    <div style={{padding:'10px'}}>
                        <p className="h4">
                            <span>{selectedFlow.flow_name}</span> |
                            <span style={{color:'blue'}}>{selectedFlow.flow_type}</span>|
                            <Badge bg="light" onClick={()=>loadFlowVariants(selectedFlow._id)}>Variants</Badge>
                        </p>
                        <p>{selectedFlow.flow_description}</p>

                        {viewVariants && (
                            <div>
                                
                                <ListGroup variant="horizontal">
                                    <ListGroup.Item key="all" style={{paddingBottom:'2px', paddingTop:'2px', backgroundColor:'#f0f0f0', fontWeight:'bold'}}>Variants</ListGroup.Item>
                                {variants && variants.map((cvariant, index)=>(
                                    <ListGroup.Item key={cvariant._id} style={{paddingBottom:'2px', paddingTop:'2px'}}>
                                       {cvariant.version_name}
                                    </ListGroup.Item>
                                ))}
                                </ListGroup>
                                
                            </div>
                        )}

                        <hr />


                        
                        

                        {selectedFlow.flow_type == "workflow" && (
                            <div>
                                <p className='h4'>Nodes</p>
                                
                                {selectedFlow && selectedFlow.architecture && selectedFlow.architecture.nodes && selectedFlow.architecture.nodes.map((cnode, index)=>(
                                    <Card>
                                        <Card.Header style={{fontWeight:'bold'}}>
                                        {cnode.name}
                                        </Card.Header>
                                        <Card.Body>
                                        {cnode.actions && cnode.actions.map((caction, index)=>(
                                            <>
                                                <p style={{fontWeight:'bold'}}>{caction.action_name}</p>
                                                <Row>
                                                    <Col>
                                                    <p>Inputs</p>
                                                    <ul>
                                                    {caction.inputs && caction.inputs.map((cinput, index)=>(
                                                        <li style={{marginBottom:'10px'}}>
                                                            <ul>
                                                                <li style={{fontWeight:'bold'}}>{cinput.name}</li>
                                                                <li>{cinput.type}</li>
                                                                <li>{cinput.description}</li>
                                                            </ul>
                                                            
                                                        </li>
                                                    ))}
                                                    </ul>
                                                   
                                                    </Col>
                                                    <Col>
                                                    <p>Outputs</p>
                                                    <ul>
                                                    {caction.outputs && caction.outputs.map((coutput, index)=>(
                                                        <li style={{marginBottom:'10px'}}>
                                                            <ul>
                                                                <li style={{fontWeight:'bold'}}>{coutput.name}</li>
                                                                <li>{coutput.type}</li>
                                                            </ul>
                                                            
                                                        </li>
                                                    ))}
                                                    </ul>
                                                   
                                                    
                                                    </Col>
                                                </Row>
                                            </>
                                        ))}
                                        </Card.Body>
                                  </Card>
                                ))}
                               
                                

                                <hr />
                               
                                <p className='h4'>Edges</p>
                                {selectedFlow && selectedFlow.architecture && selectedFlow.architecture.edges && selectedFlow.architecture.edges.map((cedge, index)=>(
                                  <Card style={{padding:"10px"}}>
                                    <p>{cedge.source_node}|{cedge.source_action} -> {cedge.target_node}|{cedge.target_action}</p>
                                  </Card>
                                ))}

                                <hr />
                                <p className='h4'>Data Connections</p>
                                {selectedFlow && selectedFlow.architecture && selectedFlow.architecture.datasources && selectedFlow.architecture.datasources.map((cdatasource, index)=>(
                                  <Card style={{padding:"10px"}}>
                                    <p>{cdatasource.sourceHandle} -> {cdatasource.targetHandle}</p>
                                  </Card>
                                ))}

                                
                            </div>
                        )}

                     {selectedFlow.flow_type == "agent" && (
                            <div>
                                <p className='h4'>Reasoner</p>
                                {selectedFlow.architecture && selectedFlow.architecture.reasoner && (
                                    <Card style={{padding:"10px"}}>
                                        <p>LLM Model : {selectedFlow.architecture.reasoner.model}</p>
                                        <p>Model Instructions</p>

                                    </Card>
                                )}

                                <hr />

                                <p className='h4'>Tools</p>
                                {selectedFlow.architecture && selectedFlow.architecture.tools && selectedFlow.architecture.tools.map((ctool, index)=>(
                                    <Card style={{padding:"10px"}}>
                                        <p style={{fontWeight:'bold'}}>{ctool.type} : {ctool.name}</p>
                                        <p>{ctool.description}</p>
                                        <ul>
                                            {ctool.inputs.map((cinput, index)=>(
                                                <li>
                                                    <ul>
                                                        <li style={{fontWeight:'bold'}}>{cinput.name}</li>
                                                        <li>{cinput.type}</li>
                                                        <li>{cinput.description}</li>
                                                    </ul>
                                                </li>
                                            ))}
                                        </ul>
                                        
                                        
                                        
                                    </Card>
                                ))}

                            </div>
                        )}

                    </div>
                  )}





                </Col>
            </Row>

          


            

            

        </div>



    )


}

export default FlowScreen


