# Copyright 2026 Pixagan Technologies
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.


import os
import datetime

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import List

from pydantic import BaseModel
from typing import List, Optional
import uvicorn

from dotenv import load_dotenv
load_dotenv()

from laeyerz_nodes.dbs.MongoNode import MongoNode
from laeyerz.utils.KeyManager import KeyManager

from tower import Tower

from bson import ObjectId
import uuid
import json




class LLMModel(BaseModel):
    model: str
    inputs: str
    response: str
    params: str



class ProjectModel(BaseModel):
    name: str




class TaskRunModel(BaseModel):
    name: str
    model: str
    inputs: str
    outputs: str
    params: str
    steps: str
    state: str
    status: str
    

class FlowModel(BaseModel):
    project_id: str
    groups: list[str]
    flow_name: str
    flow_id: str
    flow_type: str
    architecture: dict


class FlowModelUpdate(BaseModel):
    version_name: str
    create_new: bool
    architecture: dict
    description: str



class LaeyerzTowerAPI:

    def __init__(self):
        print("Initializing Laeyerz TowerAPI App Backend")

        self.api =  FastAPI(
                                title="Laeyerz TowerAPI",
                                description="Backend API for Laeyerz Tower Application",
                                version="1.0.0"
                            )

        self.api.add_middleware(
                                    CORSMiddleware,
                                    allow_origins=["http://localhost:3225"],  # Add your React app's URL here
                                    allow_credentials=True,
                                    allow_methods=["*"],  # Allows all methods
                                    allow_headers=["*"],  # Allows all headers
                                )



        self.setup_routes()



        self.km = KeyManager()

        self.db = MongoNode("LaeyerzTower", config={"MONGO_URI": self.km["MONGO_URI"], "MONGO_DB": self.km["MONGO_DB"]})

        self.tower = Tower()
        


    def setup_routes(self):

         #----------Sessions -----------
        # Basic CRUD routes
        @self.api.get("/")
        async def root():
            return {"message": "Welcome to Laeyerz TowerAPI"}


        @self.api.get("/api/dashboard")
        async def dashboard():

            dashboard = await self.tower.dashboard()

            
            return {"dashboard": dashboard}

        #---------- ----------------------------------------------------

        @self.api.get("/api/projects")
        async def load_projects():

            projects = await self.tower.load_projects()


            return {"projects": projects}


        @self.api.post("/api/projects")
        async def add_project(project: ProjectModel):

            newProject = await self.tower.add_project(project)


            return {"project": newProject}



#------------------ LLMs ---------------------------
       
        @self.api.post("/api/llms")
        async def add_llm_run(llmrun: LLMModel):

            result = await self.tower.add_llm_run(llmrun)

            
            return {"message": "LLM run stored successfully"}



        @self.api.get("/api/llms")
        async def load_llm_runs(project_id:str | None = None):

            llm_list = await self.tower.load_llm_runs(project_id)

        
            return {"llm_runs": llm_list}


        @self.api.get("/api/llms/{llm_id}")
        async def load_llm_runs_detail(llm_id: str):

            llm_run = await self.tower.load_llm_runs_detail(llm_id)


            return {"llm_run": llm_run}



    #---------------------------------------------------------------

        @self.api.post("/api/tasks")
        async def log_task_run( agent_run: TaskRunModel):
            print("Storing Agent Run")

            message = await self.tower.log_task_run(agent_run)

            return {"message": "Task stored successfully"}


        @self.api.get("/api/tasks")
        async def load_tasks():
            print("Loading Tasks")

            tasklist = await self.tower.load_tasks()


            return {"tasks": tasklist}


        @self.api.get("/api/tasks/{task_id}")
        async def load_task_detail(task_id: str):

            task = await self.tower.load_task_detail(task_id)
       
            return {"task": task}


    #-------------------------Flow  ----------------------------

        @self.api.post("/api/flows/{project_id}")
        async def add_flow(project_id: str, flow_model: FlowModel):
            print("Adding a Flow")

            newFlow = await self.tower.add_flow(project_id, flow_model)

        
            return {"flow": newFlow}




        @self.api.post("/api/flows/architecture/{project_id}/{flow_id}")
        async def add_flow(project_id: str, flow_id: str, flow_model: FlowModel):
            print("Adding a Flow")

            newFlow = await self.tower.add_flow_architecture(project_id, flow_id, flow_model)
            
            
            return {"flow": newFlow}



        @self.api.put("/api/flows/{project_id}/{flow_id}")
        async def update_flow(project_id: str, flow_id: str, flow_model: FlowModelUpdate):
            print("Updating Flow")

            flow_model = flow_model.model_dump()

            agent_run = await self.tower.update_flow(project_id, flow_id, flow_model)


            return {"agent_run": "Done" }




        @self.api.get("/api/flows/{project_id}")
        async def load_flows(project_id: str):
            print("Loading Flows")

            flow_list = await self.tower.load_flows(project_id)


            return {"flows": flow_list}



        @self.api.get("/api/flows/{flow_id}")
        async def load_flow(project_id: str, flow_id: str):
            print("Loading Flows")

            cflow = await self.tower.load_flow(project_id, flow_id)


            return {"flow": cflow}


        @self.api.get("/api/flows/variants/{project_id}/{flow_id}")
        async def load_flow_variants(project_id: str, flow_id: str):
            print("Loading Flow Variants")


            variant_list = await self.tower.load_flow_variants(project_id, flow_id)


            return {"variants": variant_list}

    #---------------------------------------------------------------



    def run(self):
        uvicorn.run(self.api, host="0.0.0.0", port=6340)



#------------------------------



def main():
 
    laeyerztower = LaeyerzTowerAPI()
    laeyerztower.run()

if __name__ == "__main__":
    main()

