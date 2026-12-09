# Rooftop Classification

This repository contains a multi-class rooftop classification project built around deep learning experiments, explainable AI utilities, dataset assets, publication materials, and a frontend application.

## What is included

- Python model utilities and explainability helpers in [crp](crp/)
- Raw and prepared datasets in [dataset](dataset/)
- Experiment notebooks, checkpoints, and comparison plots in [Model Dataset 1](Model%20Dataset%201/) and [Model Dataset 3](Model%20Dataset%203/)
- Paper drafts, figures, presentations, and supporting documents in [Paper](Paper/)
- A Vite + React frontend in [frontend](frontend/)
- Python dependency files at the repository root

## Repository structure

| Path | Purpose |
| --- | --- |
| [crp](crp/) | Python package for attribution, concepts, hooks, visualization, and related analysis utilities |
| [dataset](dataset/) | Dataset workspace with train/val/test splits and loading notebooks |
| [frontend](frontend/) | Web UI for presenting or exploring project outputs |
| [Model Dataset 1](Model%20Dataset%201/) | Main experiment set for Dataset 1, including multiple model families and comparison artifacts |
| [Model Dataset 3](Model%20Dataset%203/) | Comparison and experiment outputs for Dataset 3 |
| [Paper](Paper/) | Manuscripts, figures, slides, and publication support files |
| [requirement-torch.txt](requirement-torch.txt) | PyTorch-focused dependency list |
| [requirements.txt](requirements.txt) | General Python dependency list |
| [rooftop](rooftop/) | Local Python virtual environment used during development |

## Datasets

The repository includes the dataset material needed for training, validation, testing, and reproduction.

| Dataset item | Link | Notes |
| --- | --- | --- |
| Dataset 1 | [dataset/Dataset1](dataset/Dataset1/) | Train/validation/test split for the first dataset version |
| Dataset 2 | [dataset/Dataset2](dataset/Dataset2/) | Train/validation/test split for the second dataset version |
| Compressed files | [dataset/Compressed Files](dataset/Compressed%20Files/) | Compressed dataset assets and archives |
| Data loading notebook | [dataset/Load_Data.ipynb](dataset/Load_Data.ipynb) | Notebook used to inspect and load the data |

## Model experiments

The model result folders contain notebooks, checkpoints, logs, and comparison plots for multiple architectures.

| Experiment area | Link | Notes |
| --- | --- | --- |
| Dataset 1 comparison | [Model Dataset 1](Model%20Dataset%201/) | Comparison notebook, training/validation/testing plots, and model-specific folders |
| Dataset 3 comparison | [Model Dataset 3](Model%20Dataset%203/) | Comparison notebook and result plots for the second experiment set |

Common model families represented in the repository include ResNet50, Resnet Ghost Model, VGG, ViT, KAN, and the proposed models.

## Paper and publication assets

The [Paper](Paper/) folder stores the writing and presentation materials used for the project.

| Paper folder | Link | Notes |
| --- | --- | --- |
| Main paper workspace | [Multi-Class Rooftop Classification Using Deep Neural Network Models with a GeoAI and Explainable AI](Paper/Multi-Class%20Rooftop%20Classification%20Using%20Deep%20Neural%20Network%20Models%20with%20a%20GeoAI%20and%20Explainable%20AI/) | Drafts, figures, slides, reviewer revisions, and the published PDF |
| Second paper workspace | [Second Paper](Paper/Second%20Paper/) | Empty placeholder folder kept for future material |

Selected files inside the main paper workspace include the final paper PDF, highlighted revision copies, presentation materials, architecture figures, literature survey files, and supporting images.

## Frontend

The [frontend](frontend/) folder contains a Vite + React application with TypeScript, Tailwind CSS, and shadcn-style components.

Useful commands:

```bash
cd frontend
npm install
npm run dev
```

Available frontend scripts are defined in [frontend/package.json](frontend/package.json).

## Python setup

The project uses Python for training, evaluation, notebook workflows, and explainability tooling.

Typical setup:

```bash
python -m venv rooftop
rooftop\\Scripts\\activate
pip install -r requirements.txt
pip install -r requirement-torch.txt
```

The root dependency files cover the general scientific Python stack and the PyTorch stack used by the models.

## Notes for Git upload

- The repository already contains large binary assets such as checkpoints, plots, notebooks, and paper exports.
- If you plan to push everything to Git, consider Git LFS for very large model files and dataset archives.
- The [rooftop](rooftop/) folder is a local virtual environment; keeping it in source control will significantly increase repository size.
- The repository also contains a second local environment at [frontend/rooftop](frontend/rooftop/), which is usually left untracked as well.

## Quick navigation

- [Dataset 1](dataset/Dataset1/)
- [Dataset 2](dataset/Dataset2/)
- [Model Dataset 1](Model%20Dataset%201/)
- [Model Dataset 3](Model%20Dataset%203/)
- [Main paper workspace](Paper/Multi-Class%20Rooftop%20Classification%20Using%20Deep%20Neural%20Network%20Models%20with%20a%20GeoAI%20and%20Explainable%20AI/)
- [Frontend app](frontend/)


dataset 1 - https://github.com/loosgagnet/Building-detection-and-roof-type-recognition

dataset 2 - https://www.kaggle.com/datasets/aqibrehmanpirzada/nwpuresisc45?resource=download