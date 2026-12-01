from laeyerz_nodes.dbs.MongoNode import MongoNode
from laeyerz.utils.KeyManager import KeyManager


km = KeyManager()

db = MongoNode("LaeyerzTower", config={"MONGO_URI": km["MONGO_URI"], "MONGO_DB": km["MONGO_DB"]})



# llm_runs = db.load_documents("llm_runs", {})

# for lrun in llm_runs:
#     print(lrun)

#     task_id = ""

#     if "completion_id" in lrun:
#         task_id = lrun["completion_id"]

#     inputs = {
#         "prompt": lrun["prompt"] 
#     }

#     outputs = {
#         "content": lrun["response"],
#         "finish_reason": ""
#         "tool_calls": "",
#     }

#     if "finish_reason" in lrun:
#         outputs["finish_reason"] = lrun["finish_reason"]
#     if "tool_calls" in lrun:
#         outputs["tool_calls"] = lrun["tool_calls"]

#     new_run = {
#        "project_id": lrun["project_id"],
#         "llm_id": lrun["llm_id"],
#         "task_id": task_id,
#         "name": lrun["name"],
#         "model": lrun["model"],
#         "vendor": "openai",
#         "inputs": inputs,
#         "outputs": outputs,
#         "usage": lrun["tokens"],
#         "status": "completed",
#         "metadata": lrun["metadata"],
#         "tags": []
#     }

#     db.update_document("llm_runs", str(lrun["_id"]), new_run)



# task_runs = db.load_documents("tasks", {})

# for trun in task_runs:
#     print(trun)

#     new_task = {
#         "project_id": trun["project_id"],
#         "flow_id": trun["agent_id"],
#         "task_id": trun["task_id"],
#         "flow_type": trun["tasker_type"],
#         "framework": "laeyerz",
#         "name": trun["name"],
#         "steps": json.loads(trun["run"]),
#         "outputs": json.loads(trun["outputs"]),
#         "inputs": json.loads(trun["inputs"]),
#         "state": json.loads(trun["state"]),
#         "status": "completed",
#         "usage":{},
#         "metadata":{
#             "architecture": trun["architecture"],
#         },
#         "tags": []

#     }

#     db.update_document("tasks", str(trun["_id"]), new_task)





# new_project = {
#     "name": "doqlets",
#     "description": "AI Rag platform.",
# }
# db.create_document("projects", new_project)


new_flow = {
    "project_id": "6a59d96752c5a284364fdd1e",
    "flow_name": "block_chat",
    "flow_type": "workflow",
    "architecture": {},
    "inputs": {},
    "outputs": {},
    "params": {},
}

db.create_document("flows", new_flow)

