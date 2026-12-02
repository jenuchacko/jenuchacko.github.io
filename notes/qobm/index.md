---
title: "qOBM: quantitative phase imaging in thick tissue"
permalink: /notes/qobm/
classes: wide
excerpt: "Notes on quantitative oblique back-illumination microscopy (qOBM): lessons with simulators and quizzes, and reference sheets."
header:
  teaser: /assets/images/teasers/qobm.svg
feature_row:
  - image_path: /assets/images/teasers/qobm.svg
    alt: "Two fibers lighting tissue from the same side as the objective"
    title: "Lesson 1 · Four images, one phase gradient"
    excerpt: "How epi-illuminated tissue lights itself from behind, and why subtracting two images reveals phase. Includes a DPC simulator and a short quiz. About 15 minutes."
    url: /notes/qobm/lessons/0001-four-images-to-phase-gradient.html
    btn_label: "Start lesson"
    btn_class: "btn--primary"
  - image_path: /assets/images/teasers/instrumentation.svg
    alt: "Relay lenses and light rays"
    title: "Build sheet: handheld qOBM"
    excerpt: "Signal chain, parts, timing and performance numbers reported for the handheld probe of Guang et al. (Nat. Commun. 2026), on one printable page."
    url: /notes/qobm/reference/qobm-build-sheet.html
    btn_label: "Open sheet"
    btn_class: "btn--primary"
  - image_path: /assets/images/teasers/qpi-cameras.svg
    alt: "Two phase cameras: interference rings and a grating fringe pattern"
    title: "QPI cameras: Phi Optics vs Phasics"
    excerpt: "How SLIM/GLIM and quadriwave lateral shearing interferometry work, how they are used in the literature, and how the two commercial add-ons compare."
    url: /notes/qobm/reference/qpi-cameras-phioptics-vs-phasics.html
    btn_label: "Read comparison"
    btn_class: "btn--primary"
---

Quantitative phase imaging (QPI) measures how much a sample delays light, with nanometre sensitivity and no labels. Almost every QPI method needs light to pass *through* the sample. **qOBM** (quantitative oblique back-illumination microscopy) works in epi-mode. Light from off-axis fibers scatters many times inside thick tissue and comes back up through the focal plane as a virtual oblique source. Differencing images taken with opposing fibers, then deconvolving with the phase transfer function, gives quantitative phase in tissue that light can't pass through.

These notes follow my own path toward building a qOBM system. The reference design is the handheld probe of [Guang et al., *Nat. Commun.* (2026)](https://doi.org/10.1038/s41467-026-78971-2). New lessons are added as they are finished.
{: .notice--info}

{% include feature_row type="left" %}

## Key papers

- Ford, Chu & Mertz, [Phase-gradient microscopy in thick tissue with oblique back-illumination](https://doi.org/10.1038/nmeth.2219), *Nat. Methods* 9, 1195 (2012). The origin of oblique back-illumination microscopy (OBM).
- Ledwig & Robles, [Epi-mode tomographic quantitative phase imaging in thick scattering samples](https://doi.org/10.1364/BOE.10.003605), *Biomed. Opt. Express* 10, 3605 (2019). The first quantitative version (qOBM).
- Ledwig & Robles, [Quantitative 3D refractive index tomography of opaque samples in epi-mode](https://doi.org/10.1364/OPTICA.410135), *Optica* 8, 6 (2021).
- Tian & Waller, [Quantitative differential phase contrast imaging in an LED array microscope](https://doi.org/10.1364/OE.23.011394), *Opt. Express* 23, 11394 (2015). The DPC transfer function and Tikhonov reconstruction that qOBM builds on.
- Guang et al., [Label-free, real-time optical biopsy with a handheld quantitative phase microscope](https://doi.org/10.1038/s41467-026-78971-2), *Nat. Commun.* (2026), with [reconstruction code](https://github.com/clover612/qOBMHandheld_ReconstructionCode).

These are personal study notes, not peer-reviewed material. Numbers quoted from papers are as published. Check the original sources before relying on them.
{: .notice}
