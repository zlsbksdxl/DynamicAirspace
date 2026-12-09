<p align="center">
  <img src="docs/static/images/favicon.svg" width="88" alt="UAVX logo">
</p>

<h1 align="center">Dynamic Airspace: A Benchmark for 4D Semantic Occupancy Generation for UAV</h1>

<p align="center">
  Wenli Nong<sup>1,2*</sup>&nbsp;&nbsp;&nbsp;
  Mingkang Zhou<sup>2*</sup>&nbsp;&nbsp;&nbsp;
  Wenzhuo Zhou<sup>2</sup>&nbsp;&nbsp;&nbsp;
  Yixin Zhang<sup>2</sup>&nbsp;&nbsp;&nbsp;
  Lei Wang<sup>3</sup>&nbsp;&nbsp;&nbsp;
  Tianyu Wang<sup>4</sup>&nbsp;&nbsp;&nbsp;
  Yue Yao<sup>2†</sup>
  <br>
  <sup>1</sup>Xi'an Jiaotong University&nbsp;&nbsp;&nbsp;
  <sup>2</sup>Shandong University&nbsp;&nbsp;&nbsp;
  <sup>3</sup>Griffith University&nbsp;&nbsp;&nbsp;
  <sup>4</sup>MBZUAI
  <br>
  <sup>*</sup>Equal contribution&nbsp;&nbsp;&nbsp;<sup>†</sup>Corresponding author
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.08574"><img src="https://img.shields.io/badge/arXiv-2612.08574-b31b1b?style=for-the-badge&logo=arxiv&logoColor=white" alt="arXiv 2612.08574"></a>
  &nbsp;
  <a href="https://zlsbksdxl.github.io/DynamicAirspace/"><img src="https://img.shields.io/badge/Project-Page-ff8c42?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Project page"></a>
  &nbsp;
  <img src="https://img.shields.io/badge/Dataset-Coming%20soon-9f9f9f?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIj48ZWxsaXBzZSBjeD0iMTIiIGN5PSI1LjUiIHJ4PSI3LjUiIHJ5PSIzIi8%2BPHBhdGggZD0iTTQuNSA1LjV2MTNjMCAxLjY2IDMuMzYgMyA3LjUgM3M3LjUtMS4zNCA3LjUtM3YtMTMiLz48cGF0aCBkPSJNNC41IDEyYzAgMS42NiAzLjM2IDMgNy41IDNzNy41LTEuMzQgNy41LTMiLz48L3N2Zz4%3D" alt="Dataset: coming soon">
</p>

<p align="center">
  <a href="https://zlsbksdxl.github.io/DynamicAirspace/">
    <img src="assets/teaser.webp" width="100%" alt="UAVX teaser: RGB and depth from six synchronized cameras, the semantic LiDAR point cloud and the 4D semantic occupancy recorded along a UAV flight through a town with dense traffic">
  </a>
</p>
<p align="center">
  🎬 <a href="https://zlsbksdxl.github.io/DynamicAirspace/">Watch the full one-minute teaser on the project page</a>
</p>

---

## 📢 News

- **[2026-12-05]** The paper is on [arXiv](https://arxiv.org/abs/2612.08574).
- **[2026-12-05]** The project page and the teaser video are online.
- **[Coming soon]** The code and the UAVX dataset. Watch this repository to be notified when they are released.

## 🚀 Overview

<p align="center">
  <img src="docs/static/images/overview.webp" width="100%" alt="Overview of UAVX: flight command examples with camera views and 4D semantic occupancy, 4D semantic occupancy under 6-DoF UAV motion conditioned on scene history, the 6-DoF trajectory and flight commands, and why a 4D occupancy world model is needed for UAVs">
</p>

- 🆘 Many UAV world models still predict the future as **2D video**, but UAVs move freely with **6-DoF motion** in 3D space, so future prediction should capture the **3D dynamic airspace**, including changes along the vertical axis.
- 🧊 We formulate future airspace prediction as **4D semantic occupancy generation** and present **UAVX**, a platform built on [CARLA-Air](https://arxiv.org/abs/2603.28032) that records synchronized UAV observations, poses, dynamic actor states and 4D semantic occupancy along 6-DoF trajectories.
- 📊 The collected data contain **34,641 synchronized frames** across 6 towns, 10 flight routes and 3 traffic densities, evaluated with a unified protocol for reconstruction, temporal consistency, generation quality and conditional control.
- 💡 Benchmarking **six representative methods** shows that temporal consistency remains a major challenge: even the best-performing method, GenieDrive, reaches only **65.31%**. Methods that model the temporal evolution of UAV motion tend to perform better.

## 🛩️ The UAVX Platform

UAVX replays 6-DoF UAV trajectories in CARLA-Air under low, medium and high traffic, synchronously records six-view RGB, depth and semantic images, LiDAR, UAV poses and the states of surrounding vehicles and pedestrians, and turns them into gravity-aligned 4D semantic occupancy sequences paired with the trajectories and flight commands.

<p align="center">
  <img src="docs/static/images/platform.webp" width="100%" alt="UAVX pipeline: 6-DoF trajectory replay in CARLA towns under three traffic densities, synchronized recording of cameras, LiDARs, UAV pose and actor states, semantic refinement, gravity alignment and voxelization into 4D occupancy packaged with scene flow, commands and trajectories">
</p>

## 📦 Dataset at a Glance

<table>
  <tr><td><b>Frames</b></td><td>34,641 synchronized frames in town-disjoint splits: 23,241 train / 5,985 val / 5,415 test</td></tr>
  <tr><td><b>Scenes</b></td><td>6 towns, 10 flight routes, 3 traffic densities (30 route–density sequences)</td></tr>
  <tr><td><b>Sensors</b></td><td>Six-view RGB, depth and semantic cameras, a 64-beam LiDAR, and 12 semantic LiDARs for dense occupancy</td></tr>
  <tr><td><b>Annotations</b></td><td>6-DoF UAV poses; poses, velocities and 3D boxes of vehicles and pedestrians; planar, vertical and yaw flight commands; scene flow</td></tr>
  <tr><td><b>Occupancy</b></td><td>128 × 128 × 64 voxels of 0.4 × 0.4 × 0.625 m in a gravity-aligned, UAV-centered frame; 12 semantic classes</td></tr>
  <tr><td><b>Clips</b></td><td>16 frames at 10 Hz (1.5 s horizon); 5,940 test clips</td></tr>
</table>

<p align="center">
  <img src="docs/static/images/dataset_statistics.webp" width="100%" alt="Dataset statistics: town-disjoint splits, average vehicles and pedestrians within 120 m per frame for each traffic density, and the distribution of planar, vertical and yaw commands">
</p>

## 🏁 Benchmark

We benchmark static triplane diffusion (SemCity, a single-frame reference), autoregressive forecasting (OccWorld and GenieDrive) and 4D conditional diffusion (OccSora, DynamicCity and UniScene). All models are trained from scratch on the UAVX training split and keep their original conditioning setup. mIoU, BG-Cons., FGSC and command accuracy (mean axis, joint) are in %, ADE and FDE in meters. **Bold**: best, <ins>underlined</ins>: second best.

<table>
  <thead>
    <tr>
      <th rowspan="2" align="left">Method</th>
      <th>Recon.</th>
      <th colspan="5">Generation</th>
      <th colspan="4">Conditional control</th>
    </tr>
    <tr>
      <th>mIoU ↑</th>
      <th>mIoU ↑</th><th>FID<sub>3D</sub> ↓</th><th>KID<sub>3D</sub> ↓</th><th>BG-Cons. ↑</th><th>FGSC ↑</th>
      <th>Mean axis ↑</th><th>Joint ↑</th><th>ADE ↓</th><th>FDE ↓</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>OccSora<br><sub>arXiv'24</sub></td><td align="right">8.59</td><td align="right">0.58</td><td align="right">31.625</td><td align="right">0.679</td><td align="right">28.30</td><td align="right">46.08</td><td align="right">46.39</td><td align="right">21.58</td><td align="right">2.618</td><td align="right">5.216</td></tr>
    <tr><td>OccWorld<br><sub>ECCV'24</sub></td><td align="right">35.61</td><td align="right"><ins>18.35</ins></td><td align="right"><ins>2.476</ins></td><td align="right"><b>0.019</b></td><td align="right"><ins>52.07</ins></td><td align="right">48.13</td><td align="right"><ins>65.61</ins></td><td align="right"><ins>57.64</ins></td><td align="right"><b>1.527</b></td><td align="right"><b>3.095</b></td></tr>
    <tr><td>SemCity<br><sub>CVPR'24</sub></td><td align="right"><ins>66.55</ins></td><td align="right">0.56</td><td align="right">12.142</td><td align="right">0.165</td><td align="right">0.50</td><td align="right">15.32</td><td align="right">30.53</td><td align="right">1.72</td><td align="right">3.681</td><td align="right">6.396</td></tr>
    <tr><td>DynamicCity<br><sub>ICLR'25</sub></td><td align="right">56.82</td><td align="right">17.42</td><td align="right"><b>1.587</b></td><td align="right"><b>0.019</b></td><td align="right">40.66</td><td align="right"><ins>52.49</ins></td><td align="right">60.22</td><td align="right">39.27</td><td align="right">1.960</td><td align="right">3.886</td></tr>
    <tr><td>UniScene<br><sub>CVPR'25</sub></td><td align="right">53.66</td><td align="right">8.73</td><td align="right">11.720</td><td align="right">0.275</td><td align="right">43.78</td><td align="right">44.24</td><td align="right">58.92</td><td align="right">40.27</td><td align="right"><ins>1.665</ins></td><td align="right"><ins>3.232</ins></td></tr>
    <tr><td>GenieDrive<br><sub>CVPR'26</sub></td><td align="right"><b>67.02</b></td><td align="right"><b>38.20</b></td><td align="right">2.499</td><td align="right"><ins>0.034</ins></td><td align="right"><b>61.59</b></td><td align="right"><b>69.03</b></td><td align="right"><b>73.14</b></td><td align="right"><b>64.76</b></td><td align="right">1.834</td><td align="right">3.807</td></tr>
  </tbody>
</table>

- 🧱 **Reconstruction favors frame-wise encoders.** GenieDrive and SemCity encode each frame independently and reach the highest semantic mIoU (67.02 and 66.55), while DynamicCity's joint spatio-temporal compression gives the highest background consistency in reconstruction (61.65).
- ⏱️ **Generation degrades over the horizon.** Frame-wise semantic accuracy declines markedly for OccWorld, DynamicCity and GenieDrive, and background and foreground consistency decline or fluctuate.
- 🕹️ **Control is far from solved.** Trajectory-conditioned OccSora and DynamicCity still reach endpoint errors of 5.216 m and 3.886 m, and even the strongest method, GenieDrive, reaches a joint command recognition accuracy of only 64.76%.

The full reconstruction, generation, distribution and trajectory tables are on the [project page](https://zlsbksdxl.github.io/DynamicAirspace/#benchmark).

## 🗺️ Release Plan

- [x] Project page and teaser video
- [x] Paper ([arXiv](https://arxiv.org/abs/2612.08574))
- [ ] Code
- [ ] UAVX dataset

## 📝 Citation

If you find this work useful, please consider citing:

```bibtex
@misc{nong2026dynamicairspace,
  title         = {Dynamic Airspace: A Benchmark for 4D Semantic
                   Occupancy Generation for UAV},
  author        = {Nong, Wenli and Zhou, Mingkang and Zhou, Wenzhuo and
                   Zhang, Yixin and Wang, Lei and Wang, Tianyu and Yao, Yue},
  year          = {2026},
  eprint        = {2612.08574},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2612.08574}
}
```

## 🙏 Acknowledgements

UAVX is built on [CARLA-Air](https://arxiv.org/abs/2603.28032) and [CARLA](https://carla.org/). The project page in [`docs/`](docs) is adapted from the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template).
