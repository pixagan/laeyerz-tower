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
cd lt_ui
npm start
```

# One shot open coming soon


## The API
| Route |  What it does | 
| --- | --- | --- |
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


## UI Usage
## Pages
### Dashboard -  Summary of traces
### LLM - Viewing LLM runs
### Tasks -  Viewing Workflow and Agent runs

