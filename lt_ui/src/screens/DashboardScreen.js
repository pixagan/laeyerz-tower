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

import { Row, Col, Button, ListGroup, InputGroup, Card } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'

import { useNavigate } from 'react-router-dom'

import { CirclePlus } from 'lucide-react'


import axios from 'axios'

import { useParams } from 'react-router-dom'


export const LaeyerzDashboardScreen = ({match, history}) => {

    
    const dispatch = useDispatch()
    const navigate = useNavigate()
   

    const [viewMode, setViewMode] = useState('flow')
 
    const [flowTitle, setFlowTitle] = useState("Flow i")
    const [selectedTaskId, setSelectedTaskId] = useState(null)

    const [dashboard, setDashboard] = useState({})
    
 


    const loadDashboard = async () => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/dashboard`, config)
       
        console.log(response.data.dashboard)

        setDashboard(response.data.dashboard)

     
      
    }

    const navigateToLLMControlPane = () => {
        navigate('/llmcontrolpane')
    }

    const navigateToAgentControlPane = () => {
        navigate('/tasks')
    }

   
 

    useEffect(() => {
        
        loadDashboard()
    }, [])

   

    return(



        <div style={{padding:'10px', marginTop:'0px', height:'110vh'}}>
        <section className="tt-hero tt-hero-cover">
                <Row className="justify-content-center text-center">
                    <Col xs={12} md={10} lg={8}>
                        <p className='tt-hero-title'>Welcome to Laeyerz Tower</p>
                        <p className='tt-hero-subtitle'>Monitoring and Tracking your Agents, Workflows and LLMs</p>
                        
                    </Col>
                </Row>
            </section>


        <Row>
            <Col>
            <Card style={{minHeight:'40vh'}}>
                <Card.Header onClick={() => navigateToLLMControlPane()} className='h4'>
                    LLM Runs
                </Card.Header>
                <Card.Body>

                    <p className='h1'>{dashboard.n_llmruns}</p>
                </Card.Body>
            </Card>
            
            </Col>
            <Col>
            <Card style={{minHeight:'40vh'}}>
                <Card.Header onClick={() => navigateToAgentControlPane()} className='h4'>
                    Task Runs
                </Card.Header>
                <Card.Body>
                    <p className='h1'> {dashboard.n_tasks}</p>
                </Card.Body>
            </Card>
            
            </Col>
            <Col>
            <Card style={{minHeight:'40vh'}}>
                <Card.Header onClick={() => navigateToAgentControlPane()} className='h4'>
                    Flows
                </Card.Header>
                <Card.Body>
                    <p className='h1'> {dashboard.n_flows}</p>
                </Card.Body>
            </Card>
            
            </Col>
        </Row>
       
           
            

        </div>



    )


}

export default LaeyerzDashboardScreen


