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

import JsonViewer from '../contentview/JsonView'



export const ReplayView = ({task}) => {


    const dispatch = useDispatch()

    const textareaRef = useRef(null)

    const [taskName, setTaskName] = useState('')
    const [taskRun, setTaskRun] = useState([])
    

 

    useEffect(() => {

      if(task && task.run) {
        setTaskRun(task.run)
      }
      else {
        console.log('No task run found')
      }
    }, [])

  

 

    return (

        <div style={{margin:'10px', minHeight:'95vh', backgroundColor:'white', padding:'10px'}}>

            <p className='h3' style={{padding:'10px', backgroundColor:'#edf0f0'}}>Replaying Run</p>

            {taskRun && taskRun.map((step, index) => (
                <Card key={step.id} style={{padding:'10px', margin:'10px'}}>
                    <p className='h5' style={{padding:'10px', backgroundColor:'#edf0f0'}}><span>{index + 1}.</span> <span>{step.name}</span></p>


                   <p className='h5' >Inputs</p>
                   {step.inputs && Object.keys(step.inputs).map((input) => (
                    <Row>
                        <Col xs={2}>
                        <p key={input}>{input}</p>
                        </Col>
                        <Col>
                        <JsonViewer data={step.inputs[input]} />
                        </Col>
                    </Row>
                      
                   ))}

                   <p className='h5'>Outputs</p>
                   {step.outputs && Object.keys(step.outputs).map((output) => (
                    <Row>
                        <Col xs={2}>
                        <p key={output}>{output}</p>
                        </Col>
                        <Col>
                        <JsonViewer data={step.outputs[output]} showToolbar={false} />
                        </Col>
                    </Row>
                    
                   ))}
                </Card>
            ))}

              
            
        </div>

    )
}


export default ReplayView
