---
title: "Degradation-Aware Image Restoration"
excerpt: "Lightweight NAFNet-inspired U-Net conditioned by an auxiliary degradation estimator branch with multi-component reconstruction, perceptual, and FFT frequency losses."
collection: portfolio
order: 7
header:
  teaser: "projects/degradation-aware-restoration/architecture.svg"
---

[**GitHub Repository**](https://github.com/yosftag1/Degradation_Aware_Image_Restoration)

## Project Overview

This project implements a compact, interpretable **degradation-aware image restoration** architecture from scratch. Rather than relying on blind restoration, the model explicitly estimates the input corruption type and severity through a lightweight auxiliary branch and injects a learned 16-dimensional degradation embedding into a NAFNet-inspired U-Net decoder.

This custom baseline served as an experimental foundation for exploring degradation synthesis and conditioning, work that later evolved into adapting pretrained generative backbones in [Controllable Diffusion Image Restoration](https://yosftag1.github.io/Controllable_Image_Restoration/).

![Degradation-Aware Image Restoration Architecture](/images/projects/degradation-aware-restoration/architecture.svg)
*NAFNet-inspired encoder–decoder paired with an auxiliary degradation estimator that conditions the bottleneck.*

## Architecture Breakdown

- **NAFNet-Inspired Lightweight U-Net**: Follows the simple-block design philosophy of NAFNet using 4 lightweight NAF-style blocks, channel attention, and encoder–decoder skip connections.
- **Auxiliary Degradation Estimator Branch**: A compact convolutional encoder (`16 → 32 → 64` channels + global average pooling) branching into three heads:
  - **Degradation Type** (3-way classification)
  - **Severity Level** (5-way classification)
  - **16D Conditioning Embedding** added directly into the decoder bottleneck so restoration adapts to the estimated corruption.

## Synthetic Degradation Pipeline

Built a custom corruption synthesis pipeline on top of **DIV2K / DF2K + OST** with variable severity:
- **Gaussian Noise**: Additive sensor noise with controllable variance
- **Motion Blur**: Directional blur kernels with randomized angle and kernel size
- **JPEG Compression**: Quality-controlled blocking and ringing artifacts
- **Color Shifts**: White-balance, saturation, and hue degradations
- **Exposure Issues**: Underexposure, overexposure, and contrast shifts

## Multi-Component Loss Stack

| Loss Component | Weight | Purpose |
|----------------|--------|---------|
| **L1 Loss** | `1.0` | Pixel-accurate structural reconstruction |
| **VGG Perceptual Loss (`relu3_4`)** | `0.1` | High-level visual and texture alignment |
| **FFT Frequency Loss** | `0.05` | Magnitude spectrum matching for sharper detail |
| **Auxiliary Classification Losses** | N/A | Supervises degradation type and severity estimation |

## Tooling & Workflow

Includes end-to-end scripts for DIV2K dataset download (`download_dataset.py`), fast debug and full/resumed training (`train.py`), degradation studies (`study_degradations.py`), single/batch inference and PSNR/SSIM evaluation (`inference.py`), and result visualization (`visualize.py`).

## Code Repository

[github.com/yosftag1/Degradation_Aware_Image_Restoration](https://github.com/yosftag1/Degradation_Aware_Image_Restoration)
