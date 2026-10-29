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
import { SquareArrowOutUpRight } from 'lucide-react'
import { FormatDateTime } from '../utils/FormatDatetime'

export const LLMRunlist = ({llmruns, selectRunRequest}) => {


    const dispatch = useDispatch()

    const [toolName, setToolName] = useState('')
    const [toolDescription, setToolDescription] = useState('')
    

    const [llmRuns, setLlmRuns] = useState([])

    const viewRunDetailRequest = (llmRunId) => {
        console.log("selectLLMRunRequest", llmRunId)
        selectRunRequest(llmRunId)
    }
 

    useEffect(() => {

       
        
    }, [])

  

 

    return (

        <div style={{marginLeft:'0px', marginRight:'0px', padding:'10px', minHeight:'95vh', maxHeight:'95vh', overflowY:'scroll', backgroundColor:'white'}}>

            <p className='h3'>LLM Runs</p>

            {llmruns && llmruns.map((llmRun) => (
                <Card>

                    <Card.Header>
                    
                    <Row>
                        
                        <Col xs={9}>
                        <p style={{fontWeight:'bold'}}>{llmRun.name}</p>
                        <p style={{fontWeight:'bold'}}>
                            <span style={{color: llmRun.status == 'Completed' ? 'green' : llmRun.status == 'Pending' ? 'orange' : 'red'}}>{llmRun.status}</span>
                            <span> | </span>
                            <span><FormatDateTime iso={llmRun.created_at} /></span>
                            </p>
                        </Col>
                        <Col>
                        <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}} onClick={()=>viewRunDetailRequest(llmRun._id)}><SquareArrowOutUpRight /></Badge>
                        </Col>
                    </Row>
                    </Card.Header>
                </Card>
              
            ))}


              
            
        </div>

    )
}


export default LLMRunlist
