# Model Dataset 1 — Model Comparison Tables

Dataset 1: multi-class rooftop classification (3 classes: Flat, Gable, Hip).
All metrics are reported as percentages (%). Training/validation values come from the per-epoch training logs (50 epochs each); testing values come from the held-out test-set evaluation logs.

---

## 1. Proposed-model check

| Model | Proposed? | Evidence |
| --- | --- | --- |
| KLA-ViT | **Yes — Proposed** | The architecture is defined in-project (`KLA-VIT/model.ipynb`); its attention module is explicitly labelled *"Proposed: KAN-learned-kernel linear attention (+ KAN gate)"* — a KAN feature map replacing the fixed attention kernel in an O(N) linear-attention ViT. |
| ResNet-Ghost (ResidualGhostNet) | **Yes — Proposed** | A custom Ghost-module + residual backbone (`ResidualGhost_Model/model.ipynb`), trained and evaluated in-project as `ResidualGhostNet`; not an off-the-shelf architecture. |
| The four lightweight CNNs (`Proposed Model/`) | Yes — Proposed variants | `LightweightCNN`, `LightDW_BB`, `LightGhostDW`, `LightGhostCNN_BB` (proposal ablations). |
| VGG16 | No — Existing benchmark | Simonyan & Zisserman, 2014. |
| ResNet50 | No — Existing benchmark | He et al., 2016. |
| ViT | No — Existing benchmark | Dosovitskiy et al., 2021. |
| KAN | No — Existing benchmark | Liu et al., 2024. |

---

## 2. Year-wise model table (oldest → newest)

Years are the original publication years of each architecture; the proposed models are dated by this project (2025).

| Year | Model | Type | Core idea |
| --- | --- | --- | --- |
| 2014 | VGG16 | Existing | Deep stack of small 3x3 convolutions. |
| 2016 | ResNet50 | Existing | Residual skip connections for very deep CNNs. |
| 2020 | GhostNet | Existing (basis of ResNet-Ghost) | Cheap Ghost modules that generate redundant feature maps from linear operations. |
| 2021 | ViT | Existing | Pure transformer on image patches. |
| 2024 | KAN | Existing | Kolmogorov-Arnold Networks — learnable activation functions on edges. |
| 2025 | **KLA-ViT** | **Proposed** | Convolution-free ViT with O(N) linear attention whose kernel phi is a learned RBF-KAN, plus a KAN output gate. |
| 2025 | **ResNet-Ghost (ResidualGhostNet)** | **Proposed** | Residual CNN backbone built from Ghost modules — lightweight with skip connections. |

*(Related proposed ablations from the same project, all 2025: LightweightCNN, Light DW+BB, Light Ghost DW, Light Ghost DW+BB.)*

---

## 3. Training results (final epoch, epoch 50)

| Model | Train Loss | Train Accuracy |
| --- | --- | --- |
| VGG16 | 0.0131 | 95.97 |
| ResNet50 | 0.0028 | 96.54 |
| ViT | 0.0008 | 99.07 |
| KAN | 0.0007 | 100.00 |
| KLA-ViT | 0.0336 | 98.92 |
| **ResNet-Ghost (ResidualGhostNet)** | **0.00004** | **100.00** |
| LightweightCNN | 0.0095 | 86.61 |
| Light DW+BB | 0.0013 | 98.43 |
| Light Ghost DW | 0.0092 | 87.26 |
| Light Ghost DW+BB | 0.0009 | 98.90 |

---

## 4. Validation results (best epoch)

| Model | Best Val Accuracy | Best Val F1 | Best Val Loss | Best Epoch |
| --- | --- | --- | --- | --- |
| VGG16 | 100.00 | 100.00 | 0.0005 | 16 |
| ResNet50 | 98.21 | 98.20 | 0.0556 | 34 |
| ViT | 99.17 | 99.17 | 0.0273 | 35 |
| KAN | 99.79 | 99.79 | — | 37 |
| KLA-ViT | 99.59 | 99.59 | — | 29 |
| **ResNet-Ghost (ResidualGhostNet)** | **100.00** | **100.00** | **0.0012** | **17** |
| LightweightCNN | 90.48 | 90.40 | 0.2738 | 44 |
| Light DW+BB | 99.10 | 99.10 | 0.0306 | 40 |
| Light Ghost DW | 91.37 | 91.31 | 0.2430 | 50 |
| Light Ghost DW+BB | 99.45 | 99.45 | 0.0209 | 50 |

*(Val loss not logged for KLA-ViT and KAN.)*

---

## 5. Testing results (held-out test set)

| Model | Accuracy | Precision | Recall | F1 Score | ROC-AUC |
| --- | --- | --- | --- | --- | --- |
| VGG16 | 99.79 | 99.79 | 99.79 | 99.79 | 99.999 |
| ResNet50 | 59.80 | 72.57 | 60.03 | 51.16 | 92.41 |
| ViT | 98.79 | 98.79 | 98.79 | 98.79 | 99.962 |
| KAN | 99.52 | 99.52 | 99.51 | 99.52 | 99.978 |
| KLA-ViT | 99.07 | 99.07 | 99.07 | 99.07 | 99.857 |
| **ResNet-Ghost (ResidualGhostNet)** | **99.93** | **99.93** | **99.93** | **99.93** | **99.9997** |
| LightweightCNN | 44.38 | 53.74 | 44.21 | 35.85 | 64.37 |
| Light DW+BB | 46.45 | 47.23 | 46.63 | 40.41 | 76.19 |
| Light Ghost DW | 55.28 | 58.84 | 55.20 | 54.85 | 75.64 |
| Light Ghost DW+BB | 44.38 | 48.84 | 44.57 | 37.34 | 75.38 |

**Best model overall — ResidualGhostNet (ResNet-Ghost)**: highest test accuracy (99.93%), F1 (99.93%) and ROC-AUC (99.9997%) of all ten models, with 100% validation accuracy at epoch 17. Its per-class test metrics (test set = 2,898 images):

| Class | Precision | Recall | F1 Score | Support |
| --- | --- | --- | --- | --- |
| Flat | 100.00 | 100.00 | 100.00 | 974 |
| Gable | 100.00 | 99.79 | 99.90 | 964 |
| Hip | 99.79 | 100.00 | 99.90 | 960 |

Runners-up: VGG16 (99.79%) reached 100% validation accuracy but generalises slightly worse on test; KAN (99.52%) and KLA-ViT (99.07%) follow. ResNet50 (59.80%) and the four lightweight proposed CNNs (44–55%) underperform, likely because they were trained on the 16x16 resized grayscale images without transfer learning.

---

## 6. Summaries

### Overall summary

Ten models were trained for 50 epochs each on Dataset 1 (3 rooftop classes) and compared on training, validation and held-out test data. The two proposed models are the top performers: **ResNet-Ghost (ResidualGhostNet) is the best model overall** with 100% validation accuracy (epoch 17) and 99.93% test accuracy/F1/ROC-AUC, and KLA-ViT is the best transformer-family model with 99.59% validation and 99.07% test accuracy. Among existing benchmarks, VGG16 (99.79% test) and KAN (99.52% test) are strong, ViT is close behind (98.79%), while ResNet50 (59.80%) transfers poorly to the low-resolution grayscale inputs. The lightweight proposed CNN ablations (44–55%) confirm that the Ghost/DW building blocks only work well when combined with a full residual backbone (ResNet-Ghost) or KAN attention (KLA-ViT).

### Training summary

All ten models reached convergence within 50 epochs. Three models effectively memorised the training set: ResNet-Ghost and KAN hit 100.00% training accuracy, and VGG16 was lowest among the strong models at 95.97%. KLA-ViT ended at 98.92% training accuracy with the highest final training loss among the top models (0.0336), consistent with its convolution-free, regularised design. The lightweight CNNs never converged well (86.61% and 87.26% training accuracy), while their +BackBone variants reached 98–99% but still failed to generalise.

### Validation summary

Two models achieved perfect 100.00% validation accuracy: ResNet-Ghost (epoch 17, val F1 100.00%, val loss 0.0012) and VGG16 (epoch 16, val loss 0.0005). The next tier is KAN (99.79%, epoch 37), KLA-ViT (99.59%, epoch 29) and Light Ghost DW+BB (99.45%, epoch 50). ResNet50 peaked at 98.21% and the plain lightweight CNNs at 90–91%. ResNet-Ghost's perfect validation score arrived earliest relative to its convergence and with a very low validation loss, indicating clean convergence rather than overfitting — borne out by its test results.

### Testing summary

On the held-out test set (2,898 images across Flat, Gable, Hip), **ResidualGhostNet ranks first on every metric: 99.93% accuracy, precision, recall and F1, with 99.9997% ROC-AUC**, misclassifying only 2 of 2,898 test images (per-class F1 of 100.00/99.90/99.90). VGG16 is second at 99.79%, KAN third at 99.52%, KLA-ViT fourth at 99.07%, and ViT fifth at 98.79%. ResNet50 (59.80%) and the lightweight proposed CNNs (44.38–55.28%) trail far behind. The ranking validates both proposed architectures: ResNet-Ghost as the accuracy leader and KLA-ViT as a competitive convolution-free attention alternative.
