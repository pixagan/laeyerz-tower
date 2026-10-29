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


import axios from 'axios'
import React , { useState, useEffect,} from 'react'
import { Card, Badge, InputGroup, Button, Table, Form, ListGroup, Row, Col } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { useRef } from 'react'

import { SendHorizontal, Check } from 'lucide-react'

import ResponseView from './ResponseView'
import JsonViewer from '../utils/JsonViewer'


export const LLMRunDetail = ({run_id}) => {


    const dispatch = useDispatch()

    const [toolName, setToolName] = useState('')
    const [toolDescription, setToolDescription] = useState('')

   const [selectedView, setSelectedView] = useState('response') //request, response, usage
   const [llmrundetail, setLLMRunDetail] = useState(null)


   const loadLLMRunsDetail = async (llmRunId) => {
    const response = await axios.get(`/api/llms/${llmRunId}`)
    console.log("response", response)
    //setSelectedLLMRun(response.data.llm_run)
    setLLMRunDetail(response.data.llm_run)
}


    
 

    useEffect(() => {

        loadLLMRunsDetail(run_id)
        
    }, [run_id])

  

 

    return (

        <div style={{margin:'1px', minHeight:'95vh', backgroundColor:'white', padding:'10px', maxHeight:'95vh', overflowY:'scroll'}}>

            <Card>
                <Card.Header>
                <p className='h3'>LLM Run View</p>
                </Card.Header>
                <Card.Body>



            <ListGroup horizontal>
                <ListGroup.Item style={{paddingTop:'5px', paddingBottom:'5px', backgroundColor: selectedView === 'request' ? '#007bff' : 'white', color: selectedView === 'request' ? 'white' : 'black'}} onClick={()=>setSelectedView('request')}>
                    Request
                </ListGroup.Item>
                <ListGroup.Item style={{paddingTop:'5px', paddingBottom:'5px', backgroundColor: selectedView === 'response' ? '#007bff' : 'white', color: selectedView === 'response' ? 'white' : 'black'}} onClick={()=>setSelectedView('response')}>
                    Response
                </ListGroup.Item>
                <ListGroup.Item style={{paddingTop:'5px', paddingBottom:'5px', backgroundColor: selectedView === 'usage' ? '#007bff' : 'white', color: selectedView === 'usage' ? 'white' : 'black'}} onClick={()=>setSelectedView('usage')}>
                    Usage
                </ListGroup.Item>
            </ListGroup>

            <br />

            {llmrundetail && (
                <div>
                    <p><span style={{fontWeight:'bold'}} className='h5'>LLM Run ID:</span> <span style={{fontWeight:'normal'}}>{llmrundetail.llm_id}</span></p>
                    <p><span style={{fontWeight:'bold'}} className='h5'>LLM Run Model:</span> <span style={{fontWeight:'normal'}}>{llmrundetail.model}</span></p>


                    {selectedView === 'request' && (

                        <>
                        <p><span style={{fontWeight:'bold'}} className='h5'>LLM Run Prompt:</span></p>
                    {llmrundetail.prompt.map((prompt, index) => (
                        <p key={index}><span style={{fontWeight:'normal'}}>{prompt.content}</span></p>
                    ))}
                        
                        </>
                )}

                    {selectedView === 'response' && (
                    <>
                    <p><span style={{fontWeight:'bold'}} className='h5'>LLM Run Response:</span></p>
                    {/* <p><span style={{fontWeight:'normal'}}>{llmrundetail.response}</span></p> */}
                    <ResponseView llm_response={llmrundetail.response} />

                    <p className='h5'>Tool Calls</p>
                    {llmrundetail.tool_calls && (
                        <>
                        <JsonViewer data={llmrundetail.tool_calls} />
                        </>
                    )}
         
                    </>
                    )}
                   


                    {selectedView === 'usage' && (
                    <>
                    <p className='h5'>Tokens</p>
                    <ul>
                        <li>Prompt : {llmrundetail.tokens.prompt_tokens}</li>
                        <li>Response : {llmrundetail.tokens.completion_tokens}</li>
                        <li>Total : {llmrundetail.tokens.total_tokens}</li>
                    </ul>
                    </>
                    )}
                   

                

                </div>
            )}



                </Card.Body>
            </Card>

           

              
            
        </div>

    )
}


export default LLMRunDetail
