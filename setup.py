from setuptools import setup, find_packages
from pathlib import Path

setup(
    name="laeyerz_tower",
    version="1.0", 
    author="Anil Variyar",
    author_email="pixagan@gmail.com",
    description="Tracking LLM Runs, Graph based AI Workflows and AI Agents",
    long_description=Path("README.md").read_text(encoding="utf-8"),
    long_description_content_type="text/markdown",
    url="https://github.com/pixagan/laeyerz-tower",
    packages=find_packages(),
    install_requires=[
        "requests",
        "python-dotenv",
        "simplejson",
        "uuid",
        "fastapi",
        "uvicorn",
        "pydantic",
        "pymongo",
        "bcrypt",
        "jwt",
        "datetime",
        "json",
        "laeyerz",
        "typing",
        "bson"
    ],
    classifiers=[
        "Programming Language :: Python :: 3",
        "Operating System :: OS Independent",
    ],
    keywords="ai agents workflow rag llm graph observability",
    license="Apache License 2.0",
    python_requires=">=3.8",  # Minimum Python version required
    project_urls={
    "Source": "https://github.com/pixagan/laeyerz-tower",
    "Documentation": "https://laeyerz.com",
}
)
