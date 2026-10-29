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

import { Row, Col, Button, ListGroup, InputGroup, Card, Form } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'

import { CirclePlus } from 'lucide-react'


import axios from 'axios'

import { SendHorizontal } from 'lucide-react'

import { useParams, useNavigate } from 'react-router-dom'


import { LOAD_PROJECTLIST } from '../constants/projectConstants'
import { CREATE_PROJECT } from '../constants/projectConstants'

export const ProjectlistScreen = ({match, history}) => {

    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    
    const projectlistR = useSelector(state => state.projectlistR)
    const { projects } = projectlistR

   

    const [viewMode, setViewMode] = useState('flow')
 
    const [flowTitle, setFlowTitle] = useState("Flow i")
    const [selectedProjectId, setSelectedProjectId] = useState(null)
    const [projectName, setProjectName] = useState("")
 

    const createNewProject = async () => {
        console.log("Creating new project: ", projectName)
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const response = await axios.post(`/api/projects`, {name: projectName}, config)
        console.log(response.data)
        //dispatch({type: LOAD_PROJECTLIST, payload: response.data})
        setProjectName("")
        dispatch({type: CREATE_PROJECT, payload: response.data.project})
    }


    const loadProjectlist = async () => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/projects`, config)
        console.log(response.data)

        dispatch({type: LOAD_PROJECTLIST, payload: response.data.projects})
        
      
    }

   

    const onMenuAction = (action, data) => {
        console.log("Action: ", action, "Data: ", data)
    }

    const loadProjectPage = (project_id) => {
        console.log("Loading project page: ", project_id)
        navigate(`/llmcontrolpane/${project_id}`)
    }



    useEffect(() => {
        
        loadProjectlist()
    }, [])

   

    return(



        <div style={{padding:'10px', marginTop:'0px', height:'110vh'}}>


           
            <Card>
                <Card.Header>

                <div style={{margin:'2px', marginBottom:'10px'}}>
                       

                        <Form.Control type="text" placeholder="Project Name" value={projectName} onChange={(e) => setProjectName(e.target.value)} style={{margin:'2px',backgroundColor:'#e6e8e8'}}/>

                        <Button onClick={()=>createNewProject()} style={{ marginLeft: 12, padding: '12px 24px', borderRadius: 8, border: 'none', background: '#007bff', color: '#fff', fontSize: 16 }}><SendHorizontal /></Button>


                </div>

                    
                </Card.Header>
            </Card>

            <ListGroup>
            {projects && projects.map((project) => (
                <ListGroup.Item key={project._id} onClick={()=>loadProjectPage(project._id)}>
                    <p className="h5">{project.name}</p>
                </ListGroup.Item>
            ))}
            </ListGroup>
            




            

        </div>



    )


}

export default ProjectlistScreen


