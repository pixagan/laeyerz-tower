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

from bson import ObjectId
import uuid
import json


class LLMModel(BaseModel):
    llm_id: str
    project_id: str
    groups: list[str]
    name: str
    model: str
    prompt: list[dict]
    response: str
    tokens: dict
    completion_id: str
    finish_reason: str
    status: str
    tool_calls: list[dict]


class ContextModel(BaseModel):
    type: str
    value: str

class TaskModel(BaseModel):
    name: str
    instructions:str
    context:List[ContextModel]
    mode:str

class ProjectModel(BaseModel):
    name: str

class GroupModel(BaseModel):
    name: str
    project_id: str

class WorkflowModel(BaseModel):
    description: str

class AgentRunModel(BaseModel):
    agent_id: str
    project_id: str
    group_id: str
    mode: str

class TaskRunModel(BaseModel):
    task_id: str
    project_id: str
    group_id: str
    agent_id: str
    tasker_type: str
    name: str
    architecture: dict
    run: str
    outputs: str
    inputs: str
    state: str
    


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


        


    def setup_routes(self):

         #----------Sessions -----------
        # Basic CRUD routes
        @self.api.get("/")
        async def root():
            return {"message": "Welcome to Laeyerz TowerAPI"}


        @self.api.get("/api/dashboard")
        async def dashboard():

            n_llmruns = self.db.count_documents("llm_runs")
            n_tasks   = self.db.count_documents("tasks")
            n_flows   = self.db.count_documents("flows")

            dashboard = {
                "n_llmruns": n_llmruns,
                "n_tasks": n_tasks,
                "n_flows": n_flows,
                "notifications": {},
            }
            
            return {"dashboard": dashboard}

        #---------- ----------------------------------------------------

        @self.api.get("/api/projects")
        async def load_projects():
            projects = self.db.load_all_documents("projects")
            for project in projects:
                project["_id"] = str(project["_id"])
            return {"projects": projects}


        @self.api.post("/api/projects")
        async def add_project(project: ProjectModel):

            project = project.model_dump() 
            
            newProject = {
                "name": project["name"],
                "description": "",
            }
            created_id = self.db.create_document("projects", newProject)
            newProject["_id"] = str(created_id.inserted_id)


            defaultGroup = {
                "project_id": str(created_id.inserted_id),
                "name": "__default__",
                "description": "",
            }

            group_id = self.db.create_document("groups", defaultGroup)
            
            return {"project": newProject}



        @self.api.get("/api/groups/{project_id}")
        async def load_groups(project_id:str):

            groups = self.db.load_documents("groups", {"project_id": project_id})
            for group in groups:
                group["_id"] = str(group["_id"])
            return {"groups": groups}


        @self.api.post("/api/groups")
        async def add_group(group: GroupModel):

            group = group.model_dump() 
           
            newGroup = {
                "project_id": group["project_id"],
                "name": group["name"],
                "description": "",
            }
            created_id = self.db.create_document("groups", newGroup)
            newGroup["_id"] = str(created_id.inserted_id)
            return {"group": newGroup}


#------------------ Groups ---------------------------
       
        @self.api.post("/api/llms")
        async def add_llm_run(llmrun: LLMModel):

            llmrun = llmrun.model_dump() 
            

            newLLMRun = {
                "llm_id": llmrun["llm_id"],
                "project_id": llmrun["project_id"],
                "groups": llmrun["groups"],
                "name": llmrun["name"],
                "status": llmrun["status"],
                "model": llmrun["model"],
                "prompt": llmrun["prompt"],
                "response": llmrun["response"],
                "tokens": llmrun["tokens"],
                "completion_id": llmrun["completion_id"],
                "finish_reason": llmrun["finish_reason"],
                "tool_calls": llmrun["tool_calls"],
               
            }
            
            self.db.create_document("llm_runs", newLLMRun)
            
            return {"message": "LLM run stored successfully"}



        @self.api.get("/api/llms")
        @self.api.get("/api/llms/")
        async def load_llm_runs(project_id:str | None = None, group_id:str | None = None):

            llm_runs = self.db.load_all_documents("llm_runs")
            llm_list = []
            for run in llm_runs:
                run["_id"] = str(run["_id"])
                new_run = {
                    "_id": str(run["_id"]),
                    "name": run["name"],
                    "created_at": run["created_at"],
                    "status": run["status"],
                    "model": run["model"],
                }
                llm_list.append(new_run)
        
            return {"llm_runs": llm_list}


        @self.api.get("/api/llms/{llm_id}")
        async def load_llm_runs_detail(llm_id: str):

            llm_run = self.db.load_document_id("llm_runs",  llm_id)
            llm_run["_id"] = str(llm_run["_id"])
            return {"llm_run": llm_run}



    #---------------------------------------------------------------

        @self.api.post("/api/tasks")
        async def log_task_run(agent_run: TaskRunModel):
            print("Storing Agent Run")

            agent_run = agent_run.model_dump()

            newTask = {
                "project_id": agent_run["project_id"],
                "group_id": agent_run["group_id"],
                "agent_id": agent_run["agent_id"],
                "task_id": agent_run["task_id"],
                "tasker_type": agent_run["tasker_type"],
                "name": agent_run["name"],
                "architecture": agent_run["architecture"],
                "run": json.loads(agent_run["run"]),
                "outputs": json.loads(agent_run["outputs"]),
                "inputs": json.loads(agent_run["inputs"]),
                "state": json.loads(agent_run["state"]),
                "flow_id": agent_run["agent_id"],
            }

            created_id = self.db.create_document("tasks", newTask)

            return {"message": "Task stored successfully"}


        @self.api.get("/api/tasks")
        async def load_tasks():
            print("Loading Tasks")
            tasks = self.db.load_all_documents("tasks")

            tasklist = []
            for task in tasks:
                newTask = {
                    "name": task["name"],
                    "_id": str(task["_id"]),
                    "created_at": task["created_at"],
                    "tasker_type": task["tasker_type"],
                }
                tasklist.append(newTask)
            return {"tasks": tasklist}


        @self.api.get("/api/tasks/{task_id}")
        async def load_task_detail(task_id: str):
            print("Loading Task Detail")
            task = self.db.load_document_id("tasks", task_id)
            task["_id"] = str(task["_id"])
            return {"task": task}


    #-------------------------Flow  ----------------------------

        @self.api.post("/api/flows")
        async def add_flow(flow_model: FlowModel):
            print("Adding a Flow")

            flow_model = flow_model.model_dump()
           
            flow_architecture = flow_model["architecture"]

            newFlow = {
                "project_id": flow_model["project_id"],
                "groups": flow_model["groups"],
                "flow_name": flow_model["flow_name"],
                "flow_type": flow_model["flow_type"],
                "architecture": flow_architecture,
                "current":""
            }

            created_id = self.db.create_document("flows", newFlow)

            variant = {
                "flow_id":str(created_id.inserted_id),
                "architecture": flow_architecture,
                "name": flow_model["flow_name"],
                "description": "",
            }

            flow_id = str(created_id.inserted_id)

            created_variant = self.db.create_document("flow_variants", variant)

            newFlow = self.db.load_document_id("flows", flow_id)
            newFlow["current"] = str(created_variant.inserted_id)
            self.db.update_document_id("flows", flow_id, newFlow)

            newFlow["_id"] = str(newFlow["_id"])
            newFlow["current"] = str(created_variant.inserted_id)
            return {"flow": newFlow}



        @self.api.put("/api/flows/{flow_id}")
        async def update_flow(flow_id: str, flow_model: FlowModelUpdate):
            print("Updating Flow")

            flow_model = flow_model.model_dump()

            current_flow = self.db.load_document_id("flows", flow_id)

            if flow_model["create_new"] == True:
                flow_variant = {
                    "flow_id": flow_id,
                    "version_name": flow_model["version_name"],
                    "architecture": flow_model["architecture"],
                    "description": flow_model["description"],
                }
                created_variant = self.db.create_document("flow_variants", flow_variant)
            else:

                current_variant = self.db.load_document_id("flow_variants", current_flow["current"])
                current_variant["architecture"] = flow_model["architecture"]
                
    
                self.db.update_document_id("flow_variants", current_variant["_id"], current_variant)

        

            

            #generate a latest variant for now

            return {"agent_run": "Done" }




        @self.api.get("/api/flows")
        async def load_flows():
            print("Loading Flows")

            flows = self.db.load_all_documents("flows")
            flow_list = []
            for flow in flows:
                flow["_id"] = str(flow["_id"])
                new_flow = {
                    "_id": str(flow["_id"]),
                    "flow_name": flow["flow_name"],
                    "flow_type": flow["flow_type"],
                }
                flow_list.append(new_flow)
            return {"flows": flow_list}



        @self.api.get("/api/flows/{flow_id}")
        async def load_flow(flow_id: str):
            print("Loading Flows")

            cflow = self.db.load_document_id("flows", flow_id)
            cflow["_id"] = str(cflow["_id"])

            current_variant = self.db.load_document_id("flow_variants", cflow["current"])

            cflow["architecture"] = current_variant["architecture"]
            cflow["version_name"] = current_variant["name"]

            return {"flow": cflow}


        @self.api.get("/api/flows/variants/{flow_id}")
        async def load_flow_variants(flow_id: str):
            print("Loading Flow Variants")

            variants = self.db.load_documents("flow_variants", {"flow_id": flow_id})
            
            variant_list = []
            for variant in variants:
                new_variant = {
                    "_id": str(variant["_id"]),
                    "version_name": variant["name"],
                    "description": variant["description"],
                }
                variant_list.append(new_variant)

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

