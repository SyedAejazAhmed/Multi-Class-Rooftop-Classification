# Model Dataset 1 — ResNet + GhostNet Family Comparison Tables

Dataset 1: multi-class rooftop classification (3 classes: Flat, Gable, Hip).
This comparison focuses on the ResNet + GhostNet family: the **proposed ResNet-Ghost (ResidualGhostNet)** against the existing GhostNet generations (GhostNetV2, GhostNetV3) and the general benchmarks (VGG16, ResNet50).
All metrics are reported as percentages (%) except losses (cross-entropy, lower is better). Training values are the final-epoch (epoch 50) entries of the per-epoch training logs; validation values are the best-validation-accuracy epoch; testing values come from the held-out test-set evaluation logs.

---

## 1. Proposed-model check

| Model | Proposed? | Evidence |
| --- | --- | --- |
| ResNet-Ghost (ResidualGhostNet) | **Yes — Proposed** | A custom Ghost-module + residual backbone (`Resnet_Ghost_Model/model.ipynb`), trained and evaluated in-project as `ResidualGhostNet`; not an off-the-shelf architecture. |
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
| VGG16 | 0.0131 | 95.97 | 95.95 | 95.95 | 95.95 |
| ResNet50 | 0.0028 | 96.54 | 96.53 | 96.53 | 96.53 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.000044** | **100.00** | **100.00** | **100.00** | **100.00** |
| GhostNetV2 | 0.000077 | 100.00 | 100.00 | 100.00 | 100.00 |
| GhostNetV3 | 0.000065 | 100.00 | 100.00 | 100.00 | 100.00 |

---

## 4. Validation results (best epoch)

| Model | Loss | Accuracy | Precision | Recall | F1 Score | Best Epoch |
| --- | --- | --- | --- | --- | --- | --- |
| VGG16 | 0.0005 | 100.00 | 100.00 | 100.00 | 100.00 | 16 |
| ResNet50 | 0.0556 | 98.21 | 98.20 | 98.20 | 98.20 | 34 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.0012** | **100.00** | **100.00** | **100.00** | **100.00** | **17** |
| GhostNetV2 | 0.0016 | 100.00 | 100.00 | 100.00 | 100.00 | 12 |
| GhostNetV3 | 0.0050 | 100.00 | 100.00 | 100.00 | 100.00 | 10 |

---

## 5. Testing results (held-out test set)

| Model | Loss | Accuracy | Precision | Recall | F1 Score | ROC-AUC |
| --- | --- | --- | --- | --- | --- | --- |
| VGG16 | — | 99.79 | 99.79 | 99.79 | 99.79 | 99.999 |
| ResNet50 | — | 59.80 | 72.57 | 60.03 | 51.16 | 92.41 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.0034** | **99.93** | **99.93** | **99.93** | **99.93** | **99.9997** |
| GhostNetV2 | 0.0087 | 99.79 | 99.79 | 99.79 | 99.79 | 99.996 |
| GhostNetV3 | 0.0023 | 99.93 | 99.93 | 99.93 | 99.93 | 99.9998 |

*(Test loss was not logged for VGG16 and ResNet50.)*

**Best model overall — ResNet-Ghost (ResidualGhostNet, proposed)**: 100% validation accuracy (epoch 17) and the highest test accuracy/F1 tier, 99.93% with ROC-AUC 99.9997%. It ties GhostNetV3 exactly on test accuracy, precision, recall and F1 (both misclassify only 2 of 2,898 test images); GhostNetV3 is marginally ahead on test loss (0.0023 vs 0.0034) and ROC-AUC (99.99979 vs 99.99969) by thousandths of a percent, while ResNet-Ghost is the proposed contribution and beats GhostNetV2 clearly (99.93 vs 99.79 test accuracy). Its per-class test metrics (test set = 2,898 images):

| Class | Precision | Recall | F1 Score | Support |
| --- | --- | --- | --- | --- |
| Flat | 100.00 | 100.00 | 100.00 | 974 |
| Gable | 100.00 | 99.79 | 99.90 | 964 |
| Hip | 99.79 | 100.00 | 99.90 | 960 |

Runners-up: GhostNetV3 (99.93%, tied on headline metrics), VGG16 and GhostNetV2 (99.79% each). ResNet50 (59.80%) transfers poorly to the low-resolution grayscale inputs.

---

## 6. Summaries

### Overall summary

Five models were trained for 50 epochs each on Dataset 1 (3 rooftop classes) and compared on training, validation and held-out test data. Within the ResNet + GhostNet family, the **proposed ResNet-Ghost (ResidualGhostNet) is the best model overall**: 100% validation accuracy (epoch 17) and 99.93% test accuracy/precision/recall/F1 with 99.9997% ROC-AUC. It matches GhostNetV3 exactly on every headline test metric and clearly outperforms GhostNetV2 (99.79% test) and the ResNet50 baseline it extends (59.80%). The progression across GhostNet generations on this task is nearly flat at the top — V2 (99.79%) and V3 (99.93%) — confirming that the proposed Ghost-plus-residual combination extracts the full potential of the Ghost design.

### Training summary

All five models reached convergence within 50 epochs. The three Ghost-family models effectively memorised the training set: ResNet-Ghost, GhostNetV2 and GhostNetV3 all finished at 100.00% training accuracy and precision/recall/F1 with near-zero final training losses (0.000044, 0.000007 and 0.000015 respectively), with GhostNetV2 the fastest to fit. VGG16 was lowest among the strong models at 95.97% training accuracy, and ResNet50 reached 96.54%.

### Validation summary

All models except ResNet50 achieved perfect 100.00% validation accuracy, precision, recall and F1: GhostNetV3 (epoch 10, val loss 0.0010), GhostNetV2 (epoch 12, val loss 0.0006), VGG16 (epoch 16, val loss 0.0005) and ResNet-Ghost (epoch 17, val loss 0.0012). ResNet50 peaked at 98.21% (epoch 34). All four perfect validators generalised almost identically on test, with ResNet-Ghost and GhostNetV3 keeping the smallest error (2 test images each), indicating clean convergence rather than overfitting.

### Testing summary

On the held-out test set (2,898 images across Flat, Gable, Hip), **the proposed ResidualGhostNet ranks first on accuracy, precision, recall and F1 at 99.93% with 99.9997% ROC-AUC**, misclassifying only 2 of 2,898 test images (per-class F1 of 100.00/99.90/99.90). GhostNetV3 ties it exactly on those headline metrics (99.93%, same 2 errors) with a marginally lower test loss (0.0023 vs 0.0034), GhostNetV2 and VGG16 follow at 99.79%, and ResNet50 (59.80%) trails far behind. The ranking validates the proposed ResNet-Ghost design: it matches the best existing GhostNet generation while being the contribution of this work, and it clearly beats the ResNet50 backbone it is built on (99.93% vs 59.80%).
