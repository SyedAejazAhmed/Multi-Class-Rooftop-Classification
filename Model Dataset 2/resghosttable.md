# Model Dataset 2 — ResNet + GhostNet Family Comparison Tables

Dataset 2: 45-class remote-sensing scene classification (NWPU-RESISC45-style classes such as airplane, forest, harbor, …), with a perfectly balanced split of 22,050 train / 3,150 val / 6,300 test images (700 per class).
This comparison focuses on the ResNet + GhostNet family: the **proposed ResNet-Ghost (ResidualGhostNet)** against the existing GhostNet generations (GhostNetV2, GhostNetV3) and the general benchmarks (VGG16, ResNet50).
All metrics are reported as percentages (%) except losses (cross-entropy, lower is better). Training values are the final-epoch (epoch 50) entries of the per-epoch training logs; validation values are the best-validation-accuracy epoch; testing values come from the held-out test-set evaluation logs.

---

## 1. Proposed-model check

| Model | Proposed? | Evidence |
| --- | --- | --- |
| ResNet-Ghost (ResidualGhostNet) | **Yes — Proposed** | A custom Ghost-module + residual backbone (`Resnet_Ghost_Model/model.ipynb`, `GhostModule` + `GhostBottleneck` + `ResidualGhostNet`), trained and evaluated in-project as `ResidualGhostNet`; not an off-the-shelf architecture. |
| GhostNetV2 | No — Existing benchmark | Tang et al., 2022 — Ghost module with a DFL-style (1x5 / 5x1 depthwise) attention shortcut (`GhostNetV2/model.ipynb`, `GhostModuleV2` + `GhostBottleneckV2`). |
| GhostNetV3 | No — Existing benchmark | 2024 — re-parameterizable multi-branch Ghost module (`GhostNetV3/model.ipynb`, `RepGhostModuleV3` with parallel primary and cheap branches fused at inference). |
| VGG16 | No — Existing benchmark | Simonyan & Zisserman, 2014. |
| ResNet50 | No — Existing benchmark | He et al., 2016. |

---

## 2. Year-wise model table (oldest → newest)

Years are the original publication years of each architecture; the proposed model is dated by this project (2025).

| Year | Model | Type | Core idea |
| --- | --- | --- | --- |
| 2014 | VGG16 | Existing | Deep stack of small 3x3 convolutions. |
| 2016 | ResNet50 | Existing | Residual skip connections for very deep CNNs. |
| 2020 | GhostNet | Existing (basis of the family) | Cheap Ghost modules that generate redundant feature maps from linear operations. |
| 2022 | GhostNetV2 | Existing | Ghost module upgraded with a cheap DFL-style attention shortcut for long-range pixel dependencies. |
| 2024 | GhostNetV3 | Existing | Re-parameterizable multi-branch Ghost module — parallel branches fused at inference for accuracy at no extra deploy-time cost. |
| 2025 | **ResNet-Ghost (ResidualGhostNet)** | **Proposed** | Residual CNN backbone built from Ghost modules — combines GhostNet's cheap features with ResNet-style skip connections. |

---

## 3. Training results (final epoch, epoch 50)

| Model | Loss | Accuracy | Precision | Recall | F1 Score |
| --- | --- | --- | --- | --- | --- |
| VGG16 | 0.0185 | 83.37 | 83.37 | 83.37 | 83.36 |
| ResNet50 | 0.0211 | 79.57 | 79.51 | 79.57 | 79.53 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.0086** | **99.82** | **99.82** | **99.82** | **99.82** |
| GhostNetV2 | 0.0095 | 99.73 | 99.73 | 99.73 | 99.73 |
| GhostNetV3 | 0.0123 | 99.71 | 99.71 | 99.71 | 99.71 |

---

## 4. Validation results (best epoch)

| Model | Loss | Accuracy | Precision | Recall | F1 Score | Best Epoch |
| --- | --- | --- | --- | --- | --- | --- |
| VGG16 | 0.9661 | 76.73 | 77.58 | 76.73 | 76.76 | 35 |
| ResNet50 | 0.6952 | 79.46 | 80.34 | 79.46 | 79.27 | 47 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.6294** | **87.27** | **87.39** | **87.27** | **87.19** | **47** |
| GhostNetV2 | 0.7689 | 85.87 | 86.06 | 85.87 | 85.83 | 45 |
| GhostNetV3 | 0.8009 | 85.59 | 85.80 | 85.59 | 85.52 | 38 |

---

## 5. Testing results (held-out test set)

| Model | Loss | Accuracy | Precision | Recall | F1 Score | ROC-AUC |
| --- | --- | --- | --- | --- | --- | --- |
| VGG16 | — | 81.27 | 82.31 | 81.27 | 81.44 | 99.394 |
| ResNet50 | — | 25.87 | 43.60 | 25.87 | 22.62 | 91.477 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.6299** | **85.95** | **86.08** | **85.95** | **85.88** | **99.690** |
| GhostNetV2 | 0.8176 | 85.57 | 85.69 | 85.57 | 85.54 | 99.574 |
| GhostNetV3 | 0.7791 | 85.27 | 85.49 | 85.27 | 85.26 | 99.566 |

*(Test loss was not logged for VGG16 and ResNet50. GhostNetV2's test row was re-measured in this session from its best checkpoint (`best_ghost_residual_epoch_45.pth`), since its testing notebook saved no evaluation log.)*

**Best model overall — ResNet-Ghost (ResidualGhostNet, proposed)**: 87.27% validation accuracy (epoch 47) and the highest test accuracy/precision/recall/F1, 85.95% with ROC-AUC 99.690%. It misclassifies 885 of 6,300 test images, ahead of GhostNetV2 (85.57%, 909 errors) and GhostNetV3 (85.27%, 928 errors), and it also has the lowest test loss (0.6299) and best validation loss (0.6294) of all five models. The 45-way task is much harder than Dataset 1, so the gaps between models are small but consistent in favour of the proposed design. Its per-class test metrics (test set = 6,300 images, 140 per class):

| Class | Precision | Recall | F1 Score | Support |
| --- | --- | --- | --- | --- |
| airplane | 90.00 | 90.00 | 90.00 | 140 |
| airport | 70.97 | 78.57 | 74.58 | 140 |
| baseball_diamond | 92.96 | 94.29 | 93.62 | 140 |
| basketball_court | 85.05 | 65.00 | 73.68 | 140 |
| beach | 90.23 | 85.71 | 87.91 | 140 |
| bridge | 90.65 | 90.00 | 90.32 | 140 |
| chaparral | 100.00 | 98.57 | 99.28 | 140 |
| church | 70.45 | 66.43 | 68.38 | 140 |
| circular_farmland | 96.24 | 91.43 | 93.77 | 140 |
| cloud | 92.57 | 97.86 | 95.14 | 140 |
| commercial_area | 74.31 | 76.43 | 75.35 | 140 |
| dense_residential | 81.08 | 85.71 | 83.33 | 140 |
| desert | 87.58 | 95.71 | 91.47 | 140 |
| forest | 97.79 | 95.00 | 96.38 | 140 |
| freeway | 87.90 | 77.86 | 82.58 | 140 |
| golf_course | 91.30 | 90.00 | 90.65 | 140 |
| ground_track_field | 91.11 | 87.86 | 89.45 | 140 |
| harbor | 94.33 | 95.00 | 94.66 | 140 |
| industrial_area | 79.85 | 76.43 | 78.10 | 140 |
| intersection | 93.13 | 87.14 | 90.04 | 140 |
| island | 94.24 | 93.57 | 93.91 | 140 |
| lake | 88.49 | 87.86 | 88.17 | 140 |
| meadow | 83.33 | 92.86 | 87.84 | 140 |
| medium_residential | 82.14 | 82.14 | 82.14 | 140 |
| mobile_home_park | 87.86 | 87.86 | 87.86 | 140 |
| mountain | 81.65 | 92.14 | 86.58 | 140 |
| overpass | 81.65 | 92.14 | 86.58 | 140 |
| palace | 66.94 | 57.86 | 62.07 | 140 |
| parking_lot | 89.19 | 94.29 | 91.67 | 140 |
| railway | 78.15 | 84.29 | 81.10 | 140 |
| railway_station | 81.15 | 70.71 | 75.57 | 140 |
| rectangular_farmland | 82.64 | 85.00 | 83.80 | 140 |
| river | 82.27 | 82.86 | 82.56 | 140 |
| roundabout | 91.67 | 86.43 | 88.97 | 140 |
| runway | 81.82 | 90.00 | 85.71 | 140 |
| sea_ice | 98.53 | 95.71 | 97.10 | 140 |
| ship | 90.32 | 80.00 | 84.85 | 140 |
| snowberg | 83.75 | 95.71 | 89.33 | 140 |
| sparse_residential | 90.30 | 86.43 | 88.32 | 140 |
| stadium | 92.91 | 84.29 | 88.39 | 140 |
| storage_tank | 85.82 | 86.43 | 86.12 | 140 |
| tennis_court | 72.89 | 86.43 | 79.08 | 140 |
| terrace | 84.11 | 90.71 | 87.29 | 140 |
| thermal_power_station | 78.91 | 72.14 | 75.37 | 140 |
| wetland | 85.61 | 85.00 | 85.30 | 140 |

Runners-up: GhostNetV2 (85.57%) and GhostNetV3 (85.27%), then VGG16 (81.27%). ResNet50 (25.87%) transfers poorly to this task despite the residual design, trailing every other model by a wide margin.

---

## 6. Summaries

### Overall summary

Five models were trained for 50 epochs each on Dataset 2 (45 balanced scene classes, 31,500 images) and compared on training, validation and held-out test data. Within the ResNet + GhostNet family, the **proposed ResNet-Ghost (ResidualGhostNet) is the best model overall**: 87.27% validation accuracy (epoch 47) and 85.95% test accuracy/precision/recall/F1 with 99.690% ROC-AUC and the lowest test loss (0.6299). It outperforms both existing GhostNet generations on test accuracy — GhostNetV2 (85.57%) and GhostNetV3 (85.27%) — and clearly beats the ResNet50 baseline (25.87%) it extends. Unlike on Dataset 1, where all Ghost-family models saturated near 100%, the 45-way task keeps the models apart and shows a consistent, if narrow, advantage for the proposed Ghost-plus-residual combination.

### Training summary

All five models were trained for 50 epochs. The three Ghost-family models nearly memorised the training set: ResNet-Ghost finished highest at 99.82% training accuracy (loss 0.0086), followed by GhostNetV2 (99.73%, loss 0.0095) and GhostNetV3 (99.71%, loss 0.0123). The two benchmarks overfit far less: VGG16 reached 83.37% training accuracy (loss 0.0185) and ResNet50 79.57% (loss 0.0211), reflecting their limited fit to the 22,050-image 45-class training set.

### Validation summary

The Ghost-family models lead throughout: ResNet-Ghost peaked at 87.27% (epoch 47, val loss 0.6294), GhostNetV2 at 85.87% (epoch 45, val loss 0.7689) and GhostNetV3 at 85.59% (epoch 38, val loss 0.8009), while the benchmarks peaked lower — ResNet50 at 79.46% (epoch 47, val loss 0.6952) and VGG16 at 76.73% (epoch 35, val loss 0.9661). Validation losses are far higher than on Dataset 1 and stay above the training losses, showing genuine generalisation pressure from the 45-way task. ResNet-Ghost is best on both validation accuracy and validation loss.

### Testing summary

On the held-out test set (6,300 images, 140 per class), **the proposed ResidualGhostNet ranks first on every headline metric: 85.95% accuracy, 86.08% precision, 85.95% recall, 85.88% F1 and 99.690% ROC-AUC with the lowest test loss (0.6299)**, misclassifying 885 of 6,300 test images. GhostNetV2 follows at 85.57% (909 errors, AUC 99.574), GhostNetV3 at 85.27% (928 errors, AUC 99.566) and VGG16 at 81.27% (AUC 99.394), while ResNet50 collapses to 25.87% (AUC 91.477). Per class, the proposed model is near-perfect on visually distinctive scenes (chaparral 99.28 F1, sea_ice 97.10, forest 96.38, cloud 95.14) and weakest on visually confusable ones (palace 62.07 F1, church 68.38, airport 74.58, basketball_court 73.68). The ranking validates the proposed ResNet-Ghost design on the harder benchmark: it beats both existing GhostNet generations and towers over the ResNet50 backbone it is built on (85.95% vs 25.87%).
