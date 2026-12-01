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

import { Row, Col, Button, ListGroup, InputGroup, Card, Form, Table } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'

import { CirclePlus, SendHorizontal } from 'lucide-react'

import axios from 'axios'



export const DocsScreen = ({match, history}) => {

    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    
   
    const [viewMode, setViewMode] = useState('create')  //view
    const [selectedAgent, setSelectedAgent] = useState(null)


    

    useEffect(() => {
        
       
    }, [])

   

    return(



        <div style={{padding:'10px', marginTop:'0px', minHeight:'110vh', padding:'10px'}}>

            <div style={{minHeight:'100vh', backgroundColor:'white', padding:'10px'}}>

            <p className="h3" style={{textAlign:'center'}}>Tracking your LLM and Task (Agent or Workflow) runs</p>
            <p>Run Locally on your Machine</p>

            <Card style={{padding:'20px'}}> 
                <p className="h4"> Track the LLM/AI Model Run</p>
                 

                    <Card.Body>



                    <table>

                        <tbody>

                            <tr>
                                <td>llm_id</td> <td>str </td>
                                <td>The LLM ID</td>
                            </tr>
                            <tr>
                                <td>project_id</td> <td>str</td>
                                <td>The project ID</td>
                            </tr>
                            <tr>
                                <td>groups</td> <td>list</td>
                                <td>The groups</td>
                            </tr>
                            <tr>
                                <td>name</td> <td>str</td>
                                <td>The name</td>
                            </tr>
                            <tr>
                                <td>model</td> <td>str</td>
                                <td>The model</td>
                            </tr>
                            <tr>
                                <td>prompt</td> <td>list</td>
                                <td>The prompt</td>
                            </tr>
                            <tr>
                                <td>response</td> <td>str</td>
                                <td>The response</td>
                            </tr>
                            <tr>
                                <td>tokens</td> <td>dict</td>
                                <td>The tokens</td>
                            </tr>
                            <tr>
                                <td>completion_id</td> <td>str</td>
                                <td>The completion ID</td>
                            </tr>
                            <tr>
                                <td>finish_reason</td> <td>str</td>
                                <td>The finish reason</td>
                            </tr>
                            <tr>
                                <td>status</td> <td>str</td>
                                <td>The status</td>
                            </tr>
                            <tr>
                                <td>tool_calls</td> <td>list</td>
                                <td>The tool calls</td>
                            </tr>
                        </tbody>
                    </table>


                    </Card.Body>
                   
                </Card>


                <Card style={{padding:'20px'}}>
                    <p className="h4"> Record and replay you Agent and Workflow Runs</p>
                    <p className="h5"> API format for Agent Runs</p>

                    <Card.Body>

                        <table>

                            <tbody>
                           
                                <tr>
                                    <td>task_id</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>project_id</td> <td>str</td> <td>The project id</td>
                                </tr>
                                <tr>
                                    <td>group_id</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>agent_id</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>tasker_type</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>name</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>architecture</td> <td>dict</td>
                                </tr>
                                <tr>
                                    <td>run</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>outputs</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>inputs</td> <td>str</td>
                                </tr>
                                <tr>
                                    <td>state</td> <td>str</td>
                                </tr>

                            </tbody>
                        </table>
                    

                    </Card.Body>

                  
                  
                </Card>



                <Card style={{padding:'20px'}}>
                     <p className="h4"> Register Flow : Agent</p>

                     <p>Fixed Instructions</p>
                     <p>Store Prompts</p>
                     <p>Register Tools</p>
                </Card>


            

            </div>

        


        </div>



    )


}

export default DocsScreen


