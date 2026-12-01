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

import { Row, Col, Button, ListGroup, InputGroup, Card, Badge } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'

import { CirclePlus } from 'lucide-react'

import axios from 'axios'

import { useParams } from 'react-router-dom'

import { LLMRunDetail } from '../components/llm/LLMRunDetail'
import { LLMRunlist } from '../components/llm/LLMRunlist'



export const LLMControlPaneScreen = ({}) => {

    
    const dispatch = useDispatch()


    const [viewLLMDetail, setViewLLMDetail] = useState(false)

    const [llmruns, setLLMRuns] = useState([])
    const [llmrundetail, setLLMRunDetail] = useState(null)
    const [selectedProject, setSelectedProject] = useState(null)


    const [selectedLLMRun, setSelectedLLMRun] = useState(null)

    const selectRunRequest = (llmRunId) => {
        console.log("selectRunRequest", llmRunId)
        //setRightPanelViewMode('detail')
        setViewLLMDetail(true)
        setSelectedLLMRun(llmRunId)
    }
    

    const loadLLMRuns = async () => {
        const response = await axios.get('/api/llms')
        console.log("response", response)
        setLLMRuns(response.data.llm_runs)
    }

    const selectProjectRequest = (projectId) => {
        console.log("selectProjectRequest", projectId)
        setSelectedProject(projectId)
    }

   


    useEffect(() => {
        loadLLMRuns()
      
    }, [])

   

    return(



        <div style={{padding:'10px', marginTop:'0px', height:'100vh'}}>

            <Row className="g-0">
                {/* <Col xs={2} style={{paddingLeft:'1px', paddingRight:'1px'}}>
                
                <ProjectViewSidebar selectProjectRequest={selectProjectRequest} />
                </Col> */}
                <Col xs={4} style={{paddingLeft:'1px', paddingRight:'1px'}}>

                <LLMRunlist llmruns={llmruns} selectRunRequest={selectRunRequest} />
                
                </Col>

                <Col xs={6} style={{paddingLeft:'1px', paddingRight:'1px'}}>
               

                {viewLLMDetail && (
                    <>
                    <Badge bg="light" onClick={() => setViewLLMDetail(false)} style={{paddingTop:'5px', paddingBottom:'5px', paddingLeft:'10px', paddingRight:'10px'}}>Close</Badge>
                    <LLMRunDetail run_id={selectedLLMRun}/>
                    </>
                    )}
                
                </Col>
            </Row>


        </div>



    )


}

export default LLMControlPaneScreen


