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


import axios from 'axios'

import { useParams } from 'react-router-dom'


export const LandingScreen = ({match, history}) => {

    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    
  
   

    const [viewMode, setViewMode] = useState('flow')

    const navigateToProjects = () => {
        navigate('/tasks')
    }
 
    

    useEffect(() => {
        
        
    }, [])

   

    return(
        <div className="tt-landing">
            <section className="tt-hero tt-hero-cover">
                <Row className="justify-content-center text-center">
                    <Col xs={12} md={10} lg={8}>
                        <p className='tt-hero-title'>Welcome to Laeyerz Tower</p>
                        <p className='tt-hero-subtitle'>Monitoring and Tracking your Agents, Workflows and LLMs</p>
                        <Button variant="primary" style={{backgroundColor: 'yellow', borderColor: '#007bff', borderRadius: '10px', color: 'black'}} onClick={() => navigateToProjects()}>Get Started</Button>
                    </Col>
                </Row>
            </section>

            <section className="tt-section">
                <div className="tt-section-inner">
                    <p className="tt-section-text">Record your Agent and Agentic WorkflowsTask Runs</p>
                </div>
            </section>

            <section className="tt-section tt-section-alt">
                <div className="tt-section-inner">
                    <p className="tt-section-text">Replay your Agent Run</p>
                </div>
            </section>

            <section className="tt-section">
                <div className="tt-section-inner">
                    <p className="tt-section-text">Track your LLM usage</p>
                </div>
            </section>

            <section className="tt-section tt-section-alt">
                <div className="tt-section-inner">
                    <p className="tt-section-text">Run locally on your machine</p>
                </div>
            </section>

        </div>
    )


}

export default LandingScreen


