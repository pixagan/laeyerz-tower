# Laeyerz-Tower is an Open-Source observability tool to allow devs to view their Laeyerz LLM calls and Flow (Workflow/Agent) runs.

It contains a server, the API allows LLM and Agent runs to be passed to it.

# Tracing LLM runs and Task runs


# Requirements

# MongoDB - pyMongo


```bash
git clone https://github.com/pixagan/laeyerz-tower.git
cd laeyerz-tower
cd tower
pip install -r requirements.txt
```

# Getting start
Start the server by navigating to the tower folder and running
```bash
cd tower
python LaeyerzTowerAPI.py
```

# Starting the frontend
```bash
cd ui
npm start
```


## The API
| Route |  What it does | 
| --- | --- |
| GET /api/dashboard | Returns Summary of Usage|
| POST /api/llms | Store LLM Runs |
| GET /api/llms | GET LLM Run list |
| GET /api/llms/{llm_id} | GET LLM Run Detail by id |
| POST /api/tasks | Store Flow Runs |
| GET /api/tasks | GET Flow run list |
| GET /api/tasks/task_id | Get the Run/Task detail |
| POST /api/flows | Add a New flow Architecture |
| GET /api/flows | Get flow list |
| GET /api/flows/{flow_id} | Get Detail of Flow |



## LLM tracker parameters
| Parameter | Format | Explaination |
| --- | --- | --- |
| model | The LLM params| |
| inputs | messages, string| |
| response | dict | |
| params | llm_model, temp | |


## Task tracker (workflow, agent runs) parameters
| Parameter | Format | Explaination |
| --- | --- | --- |
| name | | |
| model | | | 
| inputs | dict | |
| outputs | dict | |
| params | dict | task_id, flow_id, framework |
| steps | | |


## UI Usage
## Pages

### Tasks -  Viewing Workflow and Agent runs
<img width="1399" height="744" alt="Tower_FLow" src="https://github.com/user-attachments/assets/d947045d-e09c-444b-8f68-b79ae6ed8dae" />


### LLM - Viewing LLM runs
<img width="1175" height="746" alt="Tower_LLM_View" src="https://github.com/user-attachments/assets/f443325a-66c2-4bbb-8645-2a15aad65b83" />

### Dashboard -  Summary of traces
<img width="1286" height="334" alt="Tower_Dash" src="https://github.com/user-attachments/assets/b942d2ad-8060-4778-8251-7179dbafe7d0" />






