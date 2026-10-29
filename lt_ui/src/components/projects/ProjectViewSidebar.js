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


export const ProjectViewSidebar = ({selectProjectRequest}) => {


    const dispatch = useDispatch()

    const [projects, setProjects] = useState([])
    const [newProjectName, setNewProjectName] = useState('')
    const [currentProject, setCurrentProject] = useState(null)
    const [currentProjectName, setCurrentProjectName] = useState(null)

    const [viewMode, setViewMode] = useState('projects') //current
    
    const [llmRuns, setLlmRuns] = useState([])

    const [groups, setGroups] = useState([])
    const [newGroupName, setNewGroupName] = useState('')
    const [currentGroup, setCurrentGroup] = useState(null)

    const loadProjects = async() => {
        const response = await axios.get('/api/projects')
        console.log("response", response)
        setProjects(response.data.projects)
    }

    const createProject = async() => {
        const response = await axios.post('/api/projects', {name: newProjectName})
        console.log("response", response)
        setProjects([...projects, response.data.project])
    }

    const selectCurrentProject = (project) => {

        setCurrentProject(project._id)
        setCurrentProjectName(project.name)
        selectProjectRequest(project._id)
        setViewMode('current')
        loadGroups(project._id)
    }

    const loadGroups =  async(project_id) => {
        const response = await axios.get(`/api/groups/${project_id}`)
        console.log("response", response)
        setGroups(response.data.groups)
    }

    const selectCurrentGroup = (group_id) => {
        setCurrentGroup(group_id)
        
    }

    const createGroup = async() => {
        const response = await axios.post(`/api/groups`, {name: newGroupName, project_id: currentProject})
        console.log("response", response)
        setGroups([...groups, response.data.group])
    }


    useEffect(() => {

        loadProjects()
        
    }, [])

  

 

    return (

        <div style={{margin:'0px', minHeight:'95vh', backgroundColor:'white', padding:'2px', maxHeight:'95vh', overflow:'scroll'}}>

            <p className='h3'>Projects</p>

            <InputGroup>
            <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}} onClick={() => setViewMode('projects')}>
                Projects
            </Badge>
            <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}}>
                Current
            </Badge>
            </InputGroup>
           


           {viewMode === 'projects' && (

            <>

             <InputGroup>
                <Form.Control type="text" placeholder="Project Name" value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)} />
                <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}} onClick={() => createProject(newProjectName)}><Check /></Badge>
            </InputGroup>


            <ListGroup>
                {projects && projects.map((project) => (
                    <ListGroup.Item action onClick={() => selectCurrentProject(project)} style={{paddingTop:'3px', paddingBottom:'3px'}}>
                        <p style={{fontWeight:'bold', paddingBottom:'0px', paddingTop:'0px'}}>{project.name}</p>
                    </ListGroup.Item>
                ))}
            </ListGroup>
            </>
           )}

            {viewMode === 'current' && (
                <>
                <p style={{fontWeight:'bold', paddingBottom:'0px', paddingTop:'0px', color:'blue'}}>{currentProjectName}</p>

                <InputGroup>
                    <Form.Control type="text" placeholder="Group Name" value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} />
                    <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}} onClick={() => createGroup()}><Check /></Badge>
                </InputGroup>
                <ListGroup>
                    {groups && groups.map((group) => (
                        <ListGroup.Item action onClick={() => selectCurrentGroup(group._id)} style={{paddingTop:'3px', paddingBottom:'3px'}}>
                            <p style={{fontWeight:'bold', paddingBottom:'0px', paddingTop:'0px'}}>{group.name}</p>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
                </>
            )}




        </div>

    )
}


export default ProjectViewSidebar
