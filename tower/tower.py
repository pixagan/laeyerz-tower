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



class Tower:

    def __init__(self):
        print("Initializing Laeyerz Tower")
    
        self.km = KeyManager()

        self.db = MongoNode("LaeyerzTower", config={"MONGO_URI": self.km["MONGO_URI"], "MONGO_DB": self.km["MONGO_DB"]})


    async def dashboard(self):

        n_llmruns = self.db.count_documents("llm_runs")
        n_tasks   = self.db.count_documents("tasks")
        n_flows   = self.db.count_documents("flows")

        dashboard = {
            "n_llmruns": n_llmruns,
            "n_tasks": n_tasks,
            "n_flows": n_flows,
            "notifications": {},
        }
        
        return dashboard

    #---------- ----------------------------------------------------

    async def load_projects(self):
        projects = self.db.load_all_documents("projects")
        for project in projects:
            project["_id"] = str(project["_id"])

        return projects


    async def add_project(self, project):

        project = project.model_dump() 
        
        newProject = {
            "name": project["name"],
            "description": "",
        }
        created_id = self.db.create_document("projects", newProject)
        newProject["_id"] = str(created_id.inserted_id)

    
        return newProject



#------------------ LLMs ---------------------------
    
    async def add_llm_run(self, llmrun):

        llmrun = llmrun.model_dump()

        print("Adding LLM Run : ", llmrun)

        prompt = llmrun["inputs"]

        model = json.loads(llmrun["model"])
        params = json.loads(llmrun["params"])
        inputs = json.loads(llmrun["inputs"])
        outputs = json.loads(llmrun["response"])
        

        project_id = params["project_id"]

        prompt0 = inputs[0]['content']
        prompt_name =  prompt0[0:100]

        newLLMRun = {
            "llm_id": "",
            "project_id": project_id,
            "name": prompt_name,
            "status": "completed",
            "model": model["model"],
            "vendor": model["vendor"],
            "prompt": inputs,
            "params": params,
            "response": outputs["content"],
            "tokens": outputs["tokens"],
            "completion_id": outputs["completion_id"],
            "finish_reason": outputs["finish_reason"],
            "tool_calls": outputs["tool_calls"],
        }

        
        self.db.create_document("llm_runs", newLLMRun)
        
        return "LLM run stored successfully"



    async def load_llm_runs(self, project_id:str | None = None):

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
    
        return llm_list


    async def load_llm_runs_detail(self, llm_id: str):

        llm_run = self.db.load_document_id("llm_runs",  llm_id)
        llm_run["_id"] = str(llm_run["_id"])

        return llm_run



#---------------------------------------------------------------

    async def log_task_run(self, agent_run):
        print("Storing Agent Run")

        agent_run = agent_run.model_dump()


        name = agent_run["name"]
        model = json.loads(agent_run["model"])
        task_inputs = agent_run["inputs"]
        task_outputs = agent_run["outputs"]
        task_params = agent_run["params"]
        task_steps = agent_run["steps"]

        workflow_name = model['name']
        project_id = model['project_id']
        tasker_type = model['tasker_type']


        newTask = {
            "project_id": project_id,
            "tasker_type": tasker_type,
            "name": name,
            "model": model,
            "inputs": json.loads(agent_run["inputs"]),
            "outputs": json.loads(agent_run["outputs"]),
            "params": json.loads(agent_run["params"]),
            "run": json.loads(agent_run["steps"]),
            "state": agent_run["state"],
        }
      

        created_id = self.db.create_document("tasks", newTask)

        return "Task stored successfully"



    async def load_tasks(self):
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

        return tasklist


    async def load_task_detail(self, task_id: str):
        print("Loading Task Detail")
        task = self.db.load_document_id("tasks", task_id)
        task["_id"] = str(task["_id"])

        return task


#-------------------------Flow  ----------------------------

    async def add_flow(self, project_id, flow_model):
        print("Adding a Flow")

        flow_model = flow_model.model_dump()
    

        newFlow = {
            "project_id": flow_model["project_id"],
            "flow_name": flow_model["flow_name"],
            "flow_type": flow_model["flow_type"],
            "architecture": [],-
            "current":""
        }

        created_id = self.db.create_document("flows", newFlow)


        newFlow["_id"] = str(newFlow["_id"])
    
        return newFlow



    async def add_flow(self, project_id, flow_id, flow_model):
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

        return newFlow



    async def update_flow(self, project_id, flow_id, flow_model):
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

        return "Done" 



    async def load_flows(self, project_id: str):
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
        return flow_list



    async def load_flow(self, project_id: str, flow_id: str):
        print("Loading Flows")

        cflow = self.db.load_document_id("flows", flow_id)
        cflow["_id"] = str(cflow["_id"])

        current_variant = self.db.load_document_id("flow_variants", cflow["current"])

        cflow["architecture"] = current_variant["architecture"]
        cflow["version_name"] = current_variant["name"]

        return cflow



    async def load_flow_variants(self, project_id: str, flow_id: str):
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

        return variant_list

  
#------------------------------



def main():
 
    laeyerztower = Tower()
   

if __name__ == "__main__":
    main()

