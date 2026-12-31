# Everything I know about ML and camera traps

## Overview

This is a list of everything I know about machine learning and camera traps, which is presumably just a subset of what's out there... <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">email me</a> with updates, or submit pull requests.  Help me keep this page up to date!  And tell me what I got wrong about your software and your papers!

Maintained by [Dan Morris](http://dmorris.net).  Disclosure of what I work on: I contribute to several projects on ML for camera traps (particularly, [MegaDetector](https://github.com/agentmorris/MegaDetector), [SpeciesNet](https://github.com/google/cameratrapai), and [Wildlife Insights](https://wildlifeinsights.org)) and an open repository for conservation data ([lila.science](https://lila.science)).  And since I've disclosed that, I can say that although I don't filter papers for this list based on whether they use stuff I've worked on, I <i>do</i> use this list as a way of tracking how those systems are being used, so in the "papers" sections, you will see tags for a few things I want to track.

## Table of Contents

[Camera trap systems using ML](#camera-trap-systems-using-ml)  
&nbsp;&nbsp;&nbsp;&nbsp;[Systems in active development](#systems-that-appear-to-be-in-active-development)  
&nbsp;&nbsp;&nbsp;&nbsp;[Systems that appear to be less active](#systems-that-appear-to-be-less-active)  
&nbsp;&nbsp;&nbsp;&nbsp;[Systems that appear not to exist any more](#systems-that-appear-not-to-exist-any-more)  
[OSS repos about ML for camera traps](#oss-repos-about-ml-for-camera-traps)  
&nbsp;&nbsp;&nbsp;&nbsp;[Active repos](#last-updated--2021)  
&nbsp;&nbsp;&nbsp;&nbsp;[Less active repos](#last-updated--2021-1)  
[Publicly-available ML models for camera traps](#publicly-available-ml-models-for-camera-traps)  
[Smart camera traps](#smart-camera-traps)  
[Manual labeling tools people use for camera traps](#manual-labeling-tools-people-use-for-camera-traps)  
&nbsp;&nbsp;&nbsp;&nbsp;[Review papers about labeling tools](#review-papers-about-labeling-tools)  
&nbsp;&nbsp;&nbsp;&nbsp;[Tools in active development](#tools-that-appear-to-be-online-or-were-last-updated--2021)  
&nbsp;&nbsp;&nbsp;&nbsp;[Tools that appear to be less active](#tools-that-appear-to-be-less-active)  
&nbsp;&nbsp;&nbsp;&nbsp;[Non-camera-trap-specific labeling tools that people use for camera trap data](#non-camera-trap-specific-labeling-tools-that-people-use-for-camera-trap-data)  
[Post-hoc analysis tools people use for camera trap data](#post-hoc-analysis-tools-people-use-for-camera-trap-data)  
[Camera trap ML papers](#camera-trap-ml-papers)  
&nbsp;&nbsp;&nbsp;&nbsp;[Papers with summaries](#papers-with-summaries)  
&nbsp;&nbsp;&nbsp;&nbsp;[Papers I haven't read yet](#papers-i-know-exist-and-i-have-access-to-and-plan-to-read)  
&nbsp;&nbsp;&nbsp;&nbsp;[Papers that use LILA data but mostly aren't about camera traps](#lila-only-non-camera-trap-papers)  
[Data sources for camera trap ML](#data-sources-for-camera-trap-ml)  
[Metadata standards for camera trap data](#metadata-standards-for-camera-trap-data)  
[Further reading](#further-reading)  
[Places to chat about this stuff](#places-to-chat-about-this-stuff)  

<!--&nbsp;&nbsp;&nbsp;&nbsp;[Papers I don't have access to](#papers-i-dont-have-access-to-but-would-read-if-i-did)  
&nbsp;&nbsp;&nbsp;&nbsp;[Papers that are redundant citations](#papers-that-are-more-or-less-pre-publication-versions-of-another-paper-that-is-already-included)  -->

## Camera trap systems using ML

I've broken this category out into "systems that look like they're being actively developed" and "systems that are less active".  This assessment is based on visiting links and searching the Web; if I've incorrectly put something in the latter category, please <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">let me know</a>!

### Systems that appear to be in active development

#### AddaxAI

> <https://addaxdatascience.com/addaxai/>

[Open-source](https://github.com/PetervanLunteren/AddaxAI) client-side tool for running MegaDetector and a number of species classifiers, including various postprocessing steps.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/addaxai_1000.png" width="500">

#### AddaxAI-connect

> <https://addaxdatascience.com/early-warning-systems/>

Open-source cloud-based platform that receives images from connected cameras, runs AI models, and sends notifications based on specific conditions (e.g. specific species).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/addaxai-connect_1000.jpg" width="500">

#### Agouti

> <https://agouti.eu> 

Web-based tool for camera trap data management, annotation, and spatial analysis.

The [documentation](https://docs.agouti.eu/using/deployments.html#automatic-annotation) lists the available AI models, including MD, DeepFaune, SpeciesNet, an Agouti-specific model with the same classes as MD, and Agouti-specific classifiers for Western Europe, Europe, French Guiana, India, Nepal, Panama, Eastern Africa, Southern Africa, New Zealand, and Belgium.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image12_1000.png" width="500">

#### Animal Detect

> <https://www.animaldetect.com>

Online platform for processing camera trap images.  Uses MD for cropping and blank elimination, incorporates species classification, and allows similarity-based grouping in an embedding space.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/animaldetect_20250430_1200.jpg" width="600">

#### Animl

> <https://animl.camera/>

Open-source platform developed by TNC for managing data from biosecurity cameras, with real-time detection and classifications.  Code is [here](https://github.com/tnc-ca-geo/animl-frontend).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/animl_1000.jpg" width="500">

#### Biowatch

> <https://github.com/earthtoolsmaker/biowatch>

Open-source, cross-platform client-side tool for running AI models, spatial visualizations, and image review.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/biowatch_1000.jpg" width="500">

#### BoquilaHUB

> <https://boquila.org/hub>

Open-source client-side tool that runs a variety of models (MD, SpeciesNet, custom animal detectors).  Code is [here](https://github.com/boquila/boquilahub).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/boquila-hub_800.jpg" width="400">

#### CamTrap Detector

* [Home](https://camtrap.net/detector)
* [Source](https://github.com/bencevans/camtrap-detector)

Open-source client-side tool for running MegaDetector, including various postprocessing steps.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/camtrap-detector_1000.png" width="500">

#### DeepFaune

> <https://www.deepfaune.cnrs.fr/en/>

[Open-source](https://plmlab.math.cnrs.fr/deepfaune/software) client-side tool with a custom multiclass detector (based on YOLOv8s) for European animals, operating in tandem with MDv1000-sorrel and/or MDv1000-redwood.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/deepfaune-screenshot_1000.jpg" width="500">

#### DeepMeerkat

> <https://bw4sz.github.io/deepmeerkat.html>

[Open-source](https://github.com/bw4sz/DeepMeerkat) client-side tool for processing ecological videos (not necessarily from camera traps).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/deepmeerkat-main-ui_1000.jpg" width="500">

#### Ecotools

> <https://ecotools.nz/models?model=megadetector>

Web-based platform for running AI on data from multiple modalities, including MegaDetector and SpeciesNet (and also non-camera-trap models, e.g., BirdNET).  Targeted toward users in New Zealand (e.g., applies the NZ geofence for SpeciesNet results).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/ecotools_1000.jpg" width="500">

#### eVorta

<!--
* [News story](https://www.abc.net.au/news/2021-07-31/evorta-smart-camera-system-feral-cats-kangaroo-island/100337978)
* [Demo video](http://51.161.196.64/)
* [App](https://play.google.com/store/apps/details?id=com.evorta.android&pli=1)
* [Kangaroo Island case study](https://www.naturefoundation.org.au/how-to-help/donate/feral-cat-eradication-program/sponsor-a-4g-camera)
-->

> <https://web.evorta.com>

Connected camera network with cloud-based AI capabilities (for detecting and classifying Australian wildlife).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/evorta.webp" width="500">

#### HabiDATA

> <https://www.habidata.in>

Client-side tool that supports running AI models, image review, and some spatiotemporal analysis.  Supports MegaDetector, SpeciesNet, and the AddaxAI Central India species classifier.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/habidata_1000.jpg" width="500">

#### MegaDetector

> <https://github.com/agentmorris/MegaDetector>

This is not a "platform" or "system" in the same sense as other items on this list, the tooling is *almost* a "system", so for this list, I'm upgrading MegaDetector to "system".  Full disclosure: I maintain this project.

<a href="https://github.com/agentmorris/MegaDetector">MegaDetector</a> is an object detection model that is used to identify camera trap images that contain animals, people, vehicles, or none of the above; in practice, it's primarily used to eliminate blank images from large camera trap surveys.  The GitHub repo provides Python scripts to run MegaDetector and do stuff with the output, and the [MegaDetector Python package](https://pypi.org/project/megadetector/) wraps that up in pip-installable format.  MegaDetector (or its output) has also been integrated into most of the other items on this list.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/megadetector_example.jpeg" width="500">

#### OCAPI

> <https://www.terroiko.fr/ocapi>

Web-based platform for camera trap data management, uses MegaDetector and a custom classifier for European taxa (class list [here](https://ocapi-doc.terroiko.fr/#categories)).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/ocapi-screenshot_1000.jpg" width="500">

#### Reconyx connect

* [Reconyx Connect for Android](https://play.google.com/store/apps/details?id=com.reconyx.reconyx2&hl=en_US&gl=US)
* [Reconyx Connect for iOS](https://apps.apple.com/us/app/reconyx-connect/id1497202185)

Reconyx mostly makes cameras, but their mobile app includes what appears to be cloud-based AI for classifying deer/buck/doe/turkey/human/vehicle in images from connected cameras ([video](https://www.youtube.com/watch?v=pRB15wrd2DE&t=5s&ab_channel=ReconyxCameras)).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/reconyx-ai_898.jpg" width="500">

#### ScoutMind

> <https://scoutmindapp.com>

Cross-platform client-side tool for monitoring offline or online cameras; uses MD for blank/animal/person/vehicle categorization, and SpeciesNet for species suggestions.  Includes re-ID functionality.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/scoutmind_1000.jpg" width="500">

#### Timelapse

> <https://timelapse.ucalgary.ca/>

> <https://github.com/saulgreenberg/Timelapse>

Open-source client-side Windows tool for reviewing camera trap images.  Incorporates ML in the sense that it has integrated the output from <a href="https://github.com/agentmorris/MegaDetector">MegaDetector</a> and associated species classifiers.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image14_966.jpg" width="500">

#### Trapper

> <https://gitlab.com/oscf/trapper-project>

Open-source, browser-based platform for camera trap data management.  Not a single-instance cloud service; can be hosted locally or on a self-hosted VM.  Offers several AI models, including MD (see the [Trapper AI](https://gitlab.com/trapper-project/trapper-ai) module).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image19_1000.jpg" width="500">

#### TrapTagger

> <https://wildeyeconservation.org/traptagger>

[Open-source](https://github.com/WildEyeConservation/TrapTagger) online platform for camera trap data management that includes AI (for blank elimination and species classification), integration with HotSpotter for individual identification, and spatiotemporal analysis.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/TT-screenshot-15.png" width="500">

#### TrapTracker

> <https://traptracker.co.uk/>

[Open-source](https://github.com/traptracker-ai) cloud platform that includes a family (\~10) of region-specific object detection models for camera traps and drones.  Model selection and data upload are done with a desktop client.

Formerly know as "Conservation AI".  IIUC the broader program/organization is still called "Conservation AI", but the camera trap platform was renamed to "TrapTracker" in 2026.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/conservation-ai-bobcat_1000.jpg" width="500">

#### Wildlife Insights

> <https://wildlifeinsights.org>

Platform for camera trap image management that includes AI-accelerated annotation, as well as data management and spatial analysis tools.  WI is a collaboration among several NGOs, HQ'd at [WildMon](https://wildmon.ai/), with an AI component developed at Google.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wi_screen_shot_2020-12-15_at_3.46.14_pm_1000.jpg" width="500">

#### WildePod

> <https://wildepod.org/>

Web-based image management platform built for the Felidae Conservation Fund.  Uses MD for empty/animal/blank/vehicle categorization.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildepod_1000.jpg" width="500">

#### WildObs

> <https://www.wildobs.org.au/ai-image-platform>

Australia-specific deployment of Agouti, supporting SpeciesNet, MD, and several Australia-specific models (e.g. [WildObs Wet Tropics](https://huggingface.co/Addax-Data-Science/WetTropics_WildObs/tree/main), [WildObs National](https://huggingface.co/WildObs/WildObs_National/tree/main), [AWC135](https://huggingface.co/Addax-Data-Science/AWC135-AWC-v1)).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildobs-example_1000.jpg" width="500">

#### WildObserve

> https://www.qsc.earth/WildObserve/index.html

Client-side app for AI-assisted image review.  Supports MD and SpeciesNet.

> https://www.qsc.earth/WildObserve/index.html

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildobserve-screenshot_1000.jpg" width="500">

#### wildtag

> https://huggingface.co/spaces/chrissuthy/wildtag-manual  

> https://sutherlandecology.com/software.html

Client-side app for processing images through AI models.  Supports DeepFaune, SpeciesNet, and MDv5a.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildtag-screenshot.png" width="500">

#### WildTracker / StickyBeak AI

> https://wildtracker.com.au/  

> https://wildtracker.com.au/stickybeak-ai/

"WildTracker is a tool for private landholders to upload, tag, and share camera trap images of Tasmania’s exceptional wildlife."

"Stickybeak is our AI-powered tool that helps landholders and citizen scientists process thousands of wildlife camera images more efficiently."

Cloud-based platform, though I think the Stickybeak piece is a set of best practices for processing images locally.  Uses MDv1000-redwood, along with a Tasmania-specific classifier, via MEWC.

[news story](https://www.canberratimes.com.au/story/8956392/wombat-ai-software-deployed-to-track-native-animals/), [developer's project page](https://ionata.com.au/project/wildtracker-stickybeak/)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/stickybeak_1000.jpg" width="500">

#### WildTrax

> <https://www.wildtrax.ca>

Online platform for camera trap data management that includes automated blank/non-blank elimination (using MegaDetector), species classification (as of the time I'm writing this, two models are available: (a) MegaClassifier, and (b) a platform-specific cattle/non-cattle model).  Also manages acoustic data, with some AI functionality for acoustic data as well.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildtrax-thumb_640.jpg"  width="500">

#### wpsWatch

> <https://wildlabs.net/inventory/products/wpswatch>

<a href="https://wildlifeprotectionsolutions.org">Wildlife Protection Solutions</a> deploys connected cameras in protected areas to detect and combat poaching; wpsWatch is their monitoring platform, which leverages AI for both human/animal/vehicle detection (using MegaDetector) and species classification.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wps_627.jpg" width="500">

#### Zamba Cloud

> <https://www.zambacloud.com>

Cloud-based platform for no-code training of image and video classification models.  Explanatory video [here](https://www.youtube.com/watch?v=cvH9aQgYTv0).

They also maintain a [Python package](https://github.com/drivendataorg/zamba) that includes some of Zamba Cloud's functionality.  

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/zamba-thumb_800.jpg" width="400">

#### Zeemaage

> <https://zeemage.com/>

Cloud service for connected camera traps and security cameras.  Supports animal/human/vehicle/blank categorization, and species classification.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/zeemage-gallery-cameras-detected-objects-en.jpg" width="400">

#### Zooniverse

> <https://www.zooniverse.org>

This is a bit of an outlier on this list... Zooniverse is a platform for engaging <i>human</i> volunteers for data labeling.  It doesn't explicitly use ML, and it isn't explicitly about camera traps, but here's my rationalization for including it here:

1. By some arbitrary way of dividing projects, a weak plurality of the projects on Zooniverse are about camera traps.
2. By some arbitrary way of dividing data sources, Zooniverse projects <i>contribute</i> more data to the global pool of publicly-available camera trap data than any other data source (e.g. all of the <a href="https://lila.science/category/camera-traps/snapshot-safari/">Snapshot Safari projects on LILA</a> began life on Zooniverse.
3. Zooniverse is at least... noodling on the idea of incorporating ML for camera trap projects, e.g. see the <a href="https://github.com/zooniverse/subject-assistant">Zooniverse subject assistant</a>.
4. I know from anecdotal interactions that lots of Zooniverse project owners use AI to (a) remove images of humans and (b) manage the number of blanks prior to uploading images to Zooniverse.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/zooniverse00_1000.png" width="500">

#### Bounding Box Editor and Exporter (BBoxEE)

> <https://github.com/persts/BBoxEE>

Client-side tool for semi-automated labeling of camera trap images.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image2_951.jpg" width="500">

#### Declas

> <https://stangandaho.github.io/declas>

[Open-source](https://github.com/stangandaho/declas), cross-platform client-side tool for running MD and species classifiers.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/declas_1000.jpg" width="500">

#### Dudek AI Image Toolkit

> <https://ait.dudek.com>

Cloud-based platform that leverages MDv5.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/dudek_565.jpg" width="500">

#### ecoSecrets

* [Code](https://github.com/naturalsolutions/ecoSecrets)
* [Docs](https://natural-solutions.gitlab.io/geonature/annotation/)

Open-source Web app for processing camera trap images.  Docs refer to the image processing approach presented in [Zhang et al.](https://ieeexplore.ieee.org/abstract/document/7523423); MegaDetector is also mentioned in the code.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/ecosecrets-docs_1000.jpg" width="500">

#### EventFinder

> <http://cs.kingsu.ca/~mjanzen/CameraTrapSoftware.html>

Java-based tool to separate empty from non-empty images using background subtraction and color histogram comparisons.  Also see the associated [paper](https://link.springer.com/article/10.1007/s10661-019-7518-9).  Uses MD and a custom moose/elk/deer classifier in the "EventFinder Suite" version, released in 2025.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/eventfinder_1000.jpg" width="500">

#### Grizzly Systems

> <https://www.grizcam.com>

They describe a device with edge inference capability ("smart trigger") and mesh networking, and AI-enabled software tools that run locally or in the cloud.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/grizzly-systems-2024_1000.jpg" width="500">

#### PantheraIDS (Integrated Data System)

> <http://www.pantheraids.org>

Image management and analysis software used at Panthera; includes machine learning functionality for blank removal, species classification, and individual ID.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/panthera-ids_1000.jpg" width="500">

#### Cacophony Project (2040) Thermal Predator Camera

* [Home](https://www.2040.co.nz/collections/frontpage/products/thermal-predator-camera)
* [Demo video](https://www.youtube.com/watch?v=eiopklk5iic)

Thermal camera with a cloud-based AI service.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/2040-thermal_1000.jpg" width="500">


### Systems that appear to be less active

#### BuckTracker

> <https://www.spypoint.com/us/en/blog?id=298&topic=les-avantages-du-filtre-d-espces-buck-tracker-a.i>

App associated with [SpyPoint](https://www.spypoint.com) trail cameras, allowing users to filter photos by species for consumer hunting applications.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/APP_Link_EN.png" width="200">

#### Camelot

> <https://gitlab.com/camelot-project/camelot>

Open-source, runs in Java in a browser.  Developed in consultation with Fauna & Flora International.  Preliminary integration with MegaDetector allows selective review of human/animal/empty/vehicle images.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image17_900.jpg" width="500">

#### CAMinos

> <https://www.ischool.berkeley.edu/projects/2021/caminos-intelligent-trail-camera-annotation>

This looks to have been a student project, so normally I would say it's unfair to call it "inactive", but the page and video are so slick by the standards of student projects that my intention is to give it props by including it here.

Online annotation tool that combines MDv5 with a species classifier.

* [Home](https://www.ischool.berkeley.edu/projects/2021/caminos-intelligent-trail-camera-annotation)
* [Video](https://www.youtube.com/watch?v=LUnNxLg2qTo&ab_channel=StevenLeung)
* [Writeup](https://www.ischool.berkeley.edu/sites/default/files/sproject_attachments/copy_of_caminos_final_presentation.pdf)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/caminos_1000.jpg" width="500">

#### FASTCAT-Cloud

> <https://service.fastcat-cloud.org>

Online platform with several custom detectors for European wildlife, trained on GBIF data, which can be accessed via a Web demo or an API.  Integrated with <a href="https://www.ispotnature.org/">iSpot</a> (an iNat-like platform for biodiversity observation logging).  Also has a human/blank model, but details are not available on the Web page.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/fastcat-cloud-detection_838.jpg" width="500">

#### Mbaza

> <https://appsilon.com/data-for-good/mbaza-ai>

Open-source, client-side Shiny app that includes image review and client-side classifiers for two African ecosystems.  Code is <a href="https://github.com/Appsilon/mbaza">here</a>.  More information <a href="https://appsilon.com/mbaza-shiny-app-case-study/">here</a>, <a href="https://appsilon.com/applying-ai-to-nature-conservation/">here</a>, and <a href="https://appsilon.com/gabon-wildlife-ai-for-biodiversity-conservation/">here</a>.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/mbaza1_800.png" width="500">

#### MooseDar

> <https://www.moosedar.com>

Thermal-camera-based system that uses CNNs to detect moose, for accident prevention.

#### Where's the Bear?

> <https://www.cs.ucsb.edu/~ckrintz/projects/wtb.html>

IoT system with computer vision pieces for managing camera traps, currently in Southern California. They refer to having processed 1.2M images, and have used Inception with some clever synthetic data generation to get pretty good results.

"...is deployed at the UCSB Sedgwick Reserve, a 6000 acre site for environmental research and used to aggregate, manage, and analyze over 1.12M images."

#### Wild.ai

> <https://www.wildai.it/>

Still "coming soon" as of 2026.02, keeping here for tracking.

#### WildID

> <https://www.wildid.app>

Web-based platform for processing camera trap images, targeted for Southern Africa, that uses a custom multiclass detector.  Free trial available; paid version allows larger bulk uploads.

Not to be confused with [Wild.ID](https://github.com/ConservationInternational/Wild.ID) (a desktop tool for camera trap image processing that was used by the TEAM Network prior to Wildlife Insights) or [Wild-ID](https://faculty-directory.dartmouth.edu/douglas-thomas-bolger) (a desktop tool to accelerate the identification of individual animals).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildid-thumb_1000.jpg" width="500">

#### Wildlife Institute of India CaTRAT

> <https://wii.gov.in/publications/software/tiger-monitoring-software>

CaTRAT (Camera Trap Data Repository and Analysis Tool) is an internal tool used by the Wildlife Institute of India, the National Tiger Conservation Authority, and regional wildlife authorities to accelerate the processing of camera trap images, with a focus on population surveys for tigers and snow leopards.  Not a lot of information is publicly available, but [this paper](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0322136) suggests that CaTRAT uses [ExtractCompare](http://conservationresearch.org.uk/Home/ExtractCompare/index.html) for individual tiger identification. [This article](https://www.outdoorjournal.com/indias-tiger-census-sets-a-world-record-ahead-of-international-tigers-day-2020/) suggests that HotSpotter is used as well, but I can't verify that anywhere else.  ([June 2025 story](https://timesofindia.indiatimes.com/india/scientists-use-clever-trick-to-count-ghosts-of-the-mountains/articleshow/122014350.cms), [July 2025 story](https://india.mongabay.com/2025/07/snow-leopard-survey-finds-the-elusive-cat-thriving/))

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/CaTRAT.jpg" width="500">

### Systems that appear not to exist any more

This assessment is based mostly on 404's, please let me know if I've missed the boat on any of these moving somewhere I couldn't find them.

#### Wildlife Observer Network Image ID+

> <https://wildlifeobserver.net/imageidplus>

Web-based system that takes a zipfile of camera trap images and produces an estimate of the presence/number of animals in each image.

#### CAIMAN

> <https://sensingclues.org/caiman>

Cloud-based, AI-enabled system for camera trap image processing.  Integrated with online spatial analysis tools ([Focus](https://sensingclues.org/focus) and [WildCAT](https://sensingclues.org/wildcat)).  Listed as "available by the end of 2021", but not yet available as of 10/2024.

#### DeCaTron

* [Home](https://www.thinkevolveconsulting.com/green-ai-products)
* [Demo video](https://www.youtube.com/watch?v=QvNMJo3momQ)

AI-driven tool for camera trap image review, with spatial analytics.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/decatron_784.jpg" width="500">

#### RECONN.AI

> <https://www.reconn.ai>

Cloud-based tool that includes a detector and species classifier.  Documentation suggests the classifier is tailored for the American Midwest.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/reconn-ai_1000.jpg" width="500">

#### ClassifyMe

> <https://classifymeapp.com>

Thick-client tool that allows a menu of Yolov2-based models.  Five models are provided out of the gate, trained primarily on open data sets (Snapshot Serengeti, Caltech Camera Traps, Snapshot Wisconsin).  Downloadable by request.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/classifyme_699.jpg" width="500">

#### Mala ML

AI-accelerated review tool that advertises both browser-based and desktop experiences.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/mala.jpg" width="500">

#### Trailcam Data

> <https://www.trailcamdata.com>

System for removing false positives from camera trap image collections. Unclear if this is automated or manual; I think manual.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image3_740.jpg" width="500">

<!--

#### SnapCat

> <https://www.snapcatconservation.org/our-product>

TF model and maybe front-end, with plans to build a smart camera trap. Not sure how far along they are, but their Web page is nice, and they definitely make stuff, since they made this neat [waterproof scale for penguins](https://blog.synapse.com/post/how-much-does-a-magellanic-penguin-weigh).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image1_986.jpg" width="500">

-->


## OSS repos about ML for camera traps

Stratifying these based on whether they appear to be active, but this isn't updated automatically, so if I've incorrectly filed a project into the "last updated a long time ago" category, please <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">let me know</a>!

### Last updated &gt;= 2021

* CamTrap Verify (web app for verifying classifications) ([github.com/wildintelproject/wildintel-trapverify](https://github.com/wildintelproject/wildintel-trapverify))
* SpeciesNet R wrapper ([github.com/boettiger-lab/speciesnet](https://github.com/boettiger-lab/speciesnet))
* TropiCam-AI (arboreal taxa classifier) ([github.com/andrewzamp/TropiCam-AI](https://github.com/andrewzamp/TropiCam-AI))
* AWC Wildlife Classifier ([github.com/Australian-Wildlife-Conservancy-AWC/awc-wildlife-classifier](https://github.com/Australian-Wildlife-Conservancy-AWC/awc-wildlife-classifier))
* Small Animal Classifier ([github.com/agentmorris/small-animal-classifier](https://github.com/agentmorris/small-animal-classifier))
* Paying attention to other animal detections improves camera trap classification models ([github.com/gdussert/MCA_Classifier](https://github.com/gdussert/MCA_Classifier))
* A semi-automatic workflow to process camera trap images in R ([github.com/hannaboe/camera_trap_workflow](https://github.com/hannaboe/camera_trap_workflow))
* Bounding Box Editor and Exporter (BBoxEE) for the Animal Detection Network ([github.com/persts/BBoxEE](https://github.com/persts/BBoxEE))
* Camelot ([gitlab.com/camelot-project/camelot](https://gitlab.com/camelot-project/camelot))
* CameraTrapDetectoR ([github.com/TabakM/CameraTrapDetectoR](https://github.com/TabakM/CameraTrapDetectoR))
* DeepFaune software ([plmlab.math.cnrs.fr/deepfaune/software](https://plmlab.math.cnrs.fr/deepfaune/software))
* Wildlife Age-Sex Classification ([github.com/slds-lmu/wildlife-age-sex](https://github.com/slds-lmu/wildlife-age-sex))
* Wildlife Detection API (Flask app to serve MD) ([github.com/cloudpresser/wildlifeApp](https://github.com/cloudpresser/wildlifeApp))
* Image Level Label to Bounding Box Pipeline ([github.com/persts/IL2BB](https://github.com/persts/IL2BB))
* Trapper species classification ([gitlab.com/oscf/trapper-species-classifier](https://gitlab.com/oscf/trapper-species-classifier))
* Gimenez et al 2021 (integrating DL results into ecological statistics) ([github.com/oliviergimenez/computo-deeplearning-occupany-lynx](https://github.com/oliviergimenez/computo-deeplearning-occupany-lynx))
* Johanns et al 2022 (distance estimation and tracking) ([github.com/PJ-cs/DistanceEstimationTracking](https://github.com/PJ-cs/DistanceEstimationTracking))
* Pantazis et al 2021 (self-supervised learning) ([github.com/omipan/camera_traps_self_supervised](https://github.com/omipan/camera_traps_self_supervised/))
* Mbaza (species classification and Shiny app) ([github.com/Appsilon/mbaza](https://github.com/Appsilon/mbaza))
* Hilton et al 2022 (analyzing tortoise video) ([github.com/hiltonml/camera_trap_tools](https://github.com/hiltonml/camera_trap_tools))
* Haucke et al 2022 (depth from stereo) ([github.com/timmh/socrates](https://github.com/timmh/socrates))
* Cacophony Project: species classification in thermal images ([github.com/TheCacophonyProject/classifier-pipeline](https://github.com/TheCacophonyProject/classifier-pipeline))
* Oregon Critters (species classification) ([github.com/appelc/oregon_critters](https://github.com/appelc/oregon_critters))
* Mbaza AI (desktop app for CT data management) ([github.com/Appsilon/mbaza](https://github.com/Appsilon/mbaza))
* BatNet (classification of bats in CT images) ([github.com/GabiK-bat/BatNet](https://github.com/GabiK-bat/BatNet))
* SpeciesNet Studio (UI for reviewing SpeciesNet classifications) ([github.com/arunrajiah/speciesnet-studio](https://github.com/arunrajiah/speciesnet-studio))
<!-- Related to MD, but not literally 1:1 with the list of repos on the MD README -->
* BoquilaHUB (client-side tool for running models) ([github.com/boquila/boquilahub](https://github.com/boquila/boquilahub))
* MegaDetector (finds animals/people/vehicles in camera trap images) ([github.com/agentmorris/MegaDetector](https://github.com/agentmorris/MegaDetector))
* TNC Animl platform ([github.com/tnc-ca-geo/animl-frontend](https://github.com/tnc-ca-geo/animl-frontend))
* AddaxAI (formerly EcoAssist) (GUI for running models) ([github.com/PetervanLunteren/AddaxAI](https://github.com/PetervanLunteren/AddaxAI))
* Zamba ([github.com/drivendataorg/zamba](https://github.com/drivendataorg/zamba))
* TrapTagger ([github.com/WildEyeConservation/TrapTagger](https://github.com/WildEyeConservation/TrapTagger))
* Goanna detector (detector for several Australian species, esp goannas) ([github.com/agentmorris/unsw-goannas](https://github.com/agentmorris/unsw-goannas))
* Tegu detector (detector for several species in Florida, esp tegus) ([github.com/agentmorris/usgs-tegus](https://github.com/agentmorris/usgs-tegus))
* ecoSecrets ([github.com/naturalsolutions/ecoSecrets](https://github.com/naturalsolutions/ecoSecrets))
* tapis-project camera traps (edge device tools for camera traps) ([github.com/tapis-project/camera-traps](https://github.com/tapis-project/camera-traps))
* Smart camera traps (see Velasco-Montero 2024 below) ([github.com/DVM000/smart_camera_trap_research](https://github.com/DVM000/smart_camera_trap_research/))
* European mammal/bird recognition (see Schneider 2024 below) ([github.com/umr-ds/Mammal-Bird-Camera-Trap-Recognition](https://github.com/umr-ds/Mammal-Bird-Camera-Trap-Recognition))
* WildCLIP (VLMs for camera trap analysis) ([github.com/amathislab/wildclip](https://github.com/amathislab/wildclip))
* TeraiNet (species classifier for Nepal) ([github.com/alexvmt/TeraiNet](https://github.com/alexvmt/TeraiNet))
* SpeciesNet-Rust (Rust port of SpeciesNet) ([github.com/zubalis/speciesnet-rust](https://github.com/zubalis/speciesnet-rust))
* Alita (species classifier for NZ wildlife) ([github.com/Wologman/Alita](https://github.com/Wologman/Alita))
* Irvine Ranch Conservancy Animal Detection (classifier for California wildlife) ([github.com/ttgminh/Irvine-Ranch-Conservancy-Animal-Detect](https://github.com/ttgminh/Irvine-Ranch-Conservancy-Animal-Detect/))
* DeepForestVision (classifier for African tropical forests) ([github.com/MNHN-OFVI/DeepForestVision](https://github.com/MNHN-OFVI/DeepForestVision))
* DeepMeerkat (tools for video-based ecological surveys) ([github.com/bw4sz/DeepMeerkat](https://github.com/bw4sz/DeepMeerkat))
<!-- Sync'd with the list of repos on the MD README -->
* SpeciesNet (global species classifier for ~2k species) ([github.com/google/cameratrapai](https://github.com/google/cameratrapai))
* Mega-Efficient Wildlife Classifier (MEWC) (tools for training classifiers on MD crops) ([github.com/zaandahl/mewc](https://github.com/zaandahl/mewc))
* MegaDetectorLite (ONNX/TensorRT conversions for MD) ([github.com/timmh/MegaDetectorLite](https://github.com/timmh/MegaDetectorLite))
* MegaDetector-FastAPI (MD serving via FastAPI/Streamlit) ([github.com/abhayolo/megadetector-fastapi](https://github.com/abhayolo/megadetector-fastapi))
* MegaDetector UI (tools for server-side invocation of MegaDetector) ([github.com/NINAnor/megadetector_ui](https://github.com/NINAnor/megadetector_ui))
* MegaDetector Container (Docker image for running MD) ([github.com/bencevans/megadetector-contained](https://github.com/bencevans/megadetector-contained))
* MegaDetector V5 - ONNX (tools for exporting MDv5 to ONNX) ([github.com/parlaynu/megadetector-v5-onnx](https://github.com/parlaynu/megadetector-v5-onnx))
* MEWC (Mega Efficient Wildlife Classifier) ([github.com/zaandahl/mewc](https://github.com/zaandahl/mewc))
* CamTrapML (Python library for camera trap ML) ([github.com/bencevans/camtrapml](https://github.com/bencevans/camtrapml))
* WildCo-Faceblur (MD-based human blurring tool for camera traps) ([github.com/WildCoLab/WildCo_Face_Blur](https://github.com/WildCoLab/WildCo_Face_Blur))
* CamTrap Detector (MD GUI) ([github.com/bencevans/camtrap-detector](https://github.com/bencevans/camtrap-detector))
* SDZG Animl (package for running MD and other models via R) ([github.com/conservationtechlab/animl](https://github.com/conservationtechlab/animl))
* SpSeg (WII Species Segregator) ([github.com/bhlab/SpSeg](https://github.com/bhlab/SpSeg))
* Wildlife ML (detector/classifier training with active learning) ([github.com/slds-lmu/wildlife-ml](https://github.com/slds-lmu/wildlife-ml))
* BayDetect (GUI and automation pipeline for running MD) ([github.com/enguy-hub/BayDetect](https://github.com/enguy-hub/BayDetect))
* Automated Camera Trapping Identification and Organization Network (ACTION) ([github.com/humphrem/action](https://github.com/humphrem/action))
* TigerVid (animal frame/clip extraction from videos) ([github.com/sheneman/tigervid](https://github.com/sheneman/tigervid))
* Trapper AI (AI backend for the TRAPPER platform) ([gitlab.com/trapper-project/trapper-ai](https://gitlab.com/trapper-project/trapper-ai))
* video-processor (MD workflow for security camera footage) ([github.com/evz/video-processor](https://github.com/evz/video-processor))
* Declas (client-side tool for running MD and classifiers) ([github.com/stangandaho/declas](https://github.com/stangandaho/declas))
* AI for Wildlife Monitoring (real-time alerts using 4G camera traps) ([github.com/ratsakatika/camera-traps])(https://github.com/ratsakatika/camera-traps/)
* Identifying snow depth in camera trap images ([github.com/catherine-m-breen/snowpoles](https://github.com/catherine-m-breen/snowpoles))
* CATALOG: A Camera Trap Language-guided Contrastive Learning Model ([github.com/Julian075/CATALOG](https://github.com/Julian075/CATALOG))
* WildSight AI (autonomous pan/tilt camera that tracks wildlife) ([github.com/s59mz/wild-sight-ai](https://github.com/s59mz/wild-sight-ai))

### Last updated &lt; 2021

* Autofocus species classifier ([github.com/uptake/autofocus](https://github.com/uptake/autofocus))
* Torch Traps (student project on training/running classifiers on LILA data) ([github.com/winzurk/torchtraps/](https://github.com/winzurk/torchtraps))
* Deep Learning for Nilgai Management (Kutugata et al, 2021) ([github.com/mkutu/Nilgai](https://github.com/mkutu/Nilgai))
* Deep Learning for Camera Trap Images (Norouzzadeh 2018) ([github.com/Evolving-AI-Lab/deep_learning_for_camera_trap_images](https://github.com/Evolving-AI-Lab/deep_learning_for_camera_trap_images))
* DrivenData classification competition winners ([github.com/drivendataorg/hakuna-madata/](https://github.com/drivendataorg/hakuna-madata/))
* WildAnimalDetection (Jasper Ridge Biological Preserve) ([github.com/qiantianpei/WildAnimalDetection](https://github.com/qiantianpei/WildAnimalDetection))
* Willi et al species classification ([github.com/marco-willi/camera-trap-classifier](https://github.com/marco-willi/camera-trap-classifier))
* MLWIC: Machine Learning for Wildlife Image Classification in R ([github.com/mikeyEcology/MLWIC](https://github.com/mikeyEcology/MLWIC))
* MLWIC2: Machine Learning for Wildlife Image Classification ([github.com/mikeyEcology/MLWIC2](https://github.com/mikeyEcology/MLWIC2))
* Wildlife detection and classification with MD and RetinaNet ([github.com/oliviergimenez/DLcamtrap](https://github.com/oliviergimenez/DLcamtrap))

## Publicly-available ML models for camera traps

This section lists ML models one can download and run locally on camera trap data (or use in cloud-based systems).  This section does not include models that exist in online platforms but can't be downloaded locally.  Almost everything in this section will also appear in either the [systems](#camera-trap-systems-using-ml) or [repos](#oss-repos-about-ml-for-camera-traps) section on this page.

I am making a very loose effort to include last-updated dates for each of these.  Those dates are meant to very loosely capture repo activity, so that if you go looking for a classifier for ecosystem X, you can start with more active sources.  But I'm not digging that deep; if someone trained a classifier in 2016 that is totally obsolete, but they corrected a bunch of typos in their repo in 2023, they will successfully trick my algorithm for determining the last-updated date.

When possible, the first link for each line item should get you pretty close to the model weights.


### Last updated &ge; 2025

* [Tasmanian camera-trap classifier](https://huggingface.co/bwbrook/tasmania-mewc-eva02-b) (EVA-02 classifier trained for 96 Tasmanian categories) (2026)
* [Addax Data Science Canadian Subarctic](https://huggingface.co/Addax-Data-Science/ARC-ADS-v1) (fine-tuned SpeciesNet for 39 categories from Northern Manitoba) (2026)
* [Addax Data Science Central Indian Wildlife](https://huggingface.co/Addax-Data-Science/IND-ADS-v1) (fine-tuned SpeciesNet for 40 categories from Central India) (2026)
* [Addax Data Science Northern Territory Vertebrates](https://huggingface.co/Addax-Data-Science/ANT-ADS-v1) (fine-tuned SpeciesNet for 140 categories from NT, Australia) (2026)
* [Addax Data Science Hawaii](https://huggingface.co/Addax-Data-Science/HWI-ADS-v1) (fine-tuned SpeciesNet for 13 taxa in Hawaii) (2026)
* [Addax Data Science Southwest Borderlands USA](https://huggingface.co/Addax-Data-Science/SBUSA-ADS-v1) (fine-tuned SpeciesNet for 68 species in the Southwest US and the US/Mexico border region) (2026)
* [Addax Data Science New Zealand Invasives B](https://huggingface.co/Addax-Data-Science/NZI-ADS-v2) (fine-tuned SpeciesNet for 23 New Zealand taxa) (2026)
* [Addax Data Science New Zealand Invasives A](https://huggingface.co/Addax-Data-Science/NZI-ADS-v1) (YOLOv8-cls model for 17 New Zealand taxa) (2026)
* [Addax Data Science Victoria](https://huggingface.co/Addax-Data-Science/VIC-ADS-v1/tree/main) (fine-tuned SpeciesNet for 212 categories in Victoria, Australia) (2026)
* [Addax Data Science Sub-Sarahan Drylands Classifier](https://huggingface.co/Addax-Data-Science/sub_saharan_drylands_v1.pt/tree/main) (EfficientNet-V2M trained on 2.8M MD crops from LILA images, covering 328 categories) (2025)
* [Congo Basin Species Classifier](https://huggingface.co/Addax-Data-Science/CONGO-CMR-v1) (fine-tuned SpeciesNet for 12 categories in Cameroon) (2026)
* [Addax Data Science Japan Gifu](https://huggingface.co/Addax-Data-Science/Japan_Gifu_v0.2) (ResNet-50 trained on 13 taxa from  Kuraiyama Experimental Forest in Japan) (2025)
* [DeepFaune](http://pbil.univ-lyon1.fr/software/download/deepfaune/v1.5/) (Detector (YOLOv8s) and classifier (DINOv3) for European wildlife) ([code](https://plmlab.math.cnrs.fr/deepfaune/software/-/tree/master)) (2026)
* [DeepFaune UK](https://zenodo.org/records/25156911) (classifier (DINOv3) for UK wildlife) ([code](https://github.com/traptracker-ai/traptracker-offline-processor))
* [DeepFaune New England](https://code.usgs.gov/vtcfwru/deepfaune-new-england) (species classifier for New England wildlife) (2025)
* [San Diego Zoo Western USA v1](https://huggingface.co/Addax-Data-Science/WUSA-SDZWA-v1) (EfficientNet v2M for 50 classes from the Western US) (2026)
* [Irvine Ranch Conservancy Classifier](https://huggingface.co/Addax-Data-Science/SOCAL-IRC-v3-6) (EfficientNet v2S trained in MEWC for 18 classes in Southern California) ([code](https://github.com/Monitoring-Research-IRC/irc-species-classification-model)) (2026)
* [Small Animal Classifier](https://github.com/agentmorris/small-animal-classifier) (EVA-02 trained on 28 categories from downward-facing small animal cameras)
* [TropiCam-AI](https://huggingface.co/Addax-Data-Science/NEO-MNCN-v1-0/tree/main) (ConvNeXt in TF, for 84 neotropical arboreal mammal and bird taxa) ([code](https://github.com/andrewzamp/TropiCam-AI)) (2026)
* [TrapTracker UK Mammals](https://traptracker.co.uk/uk-mammals-model-card/) (YOLOv26x detector, 31 categories of UK wildlife (mostly mammals, some birds)) (2026)
* [TrapTracker Sub-Saharan Africa Mammals](https://traptracker.co.uk/sub-saharan-africa-mammals-model-card/) (YOLOv26x detector, 35 categories of African wildlife (mostly mammals, some birds)) (2026)
* [Australian Wildlife Conservancy Classifier](https://huggingface.co/Addax-Data-Science/AWC135-AWC-v1) (EfficientNetV2S trained in timm for 135 categories of Australian wildlife) (2026)
* [AHDriFT-ID](https://u.osu.edu/lipps.37/ahdrift-id) (fine-tuned SpeciesNet for 46 categories in downward-facing small animal cameras in Ohio) (2026)
* [WildObs Wet Tropics](https://huggingface.co/Addax-Data-Science/WetTropics_WildObs/tree/main) (fine-tuned SpeciesNet for 121 Australian taxa) (2026)
* [WildObs National](https://huggingface.co/WildObs/WildObs_National/tree/main) (fine-tuned SpeciesNet (according to [this notebook](https://huggingface.co/WildObs/WildObs_National/blob/main/evaluate_National_hf.ipynb)) for 46 Australian taxa) (2026)
* [TVAC](https://tonzowonzo.github.io/TVAC) (classifier for thermal images in NZ) (2026)
* [TeraiNet](https://huggingface.co/alexvmt/TeraiNet) (EfficientNetV2M trained on MD crops for 10 classes relevant to the Terai region of Nepal) ([code](https://github.com/alexvmt/TeraiNet)) (2025)
* [U Tasmania model for Tasmanian vertebrates](https://huggingface.co/Addax-Data-Science/Tasmanian_vertebrates) (EfficientNetV2S trained on MD crops for 96 classes) (2025)
* [SpeciesNet](https://github.com/google/cameratrapai) (global species classifier for ~2k categories) (2025)
* [Weka Research New Zealand Alita](https://huggingface.co/Addax-Data-Science/New_Zealand_Alita_v1/tree/main) (77 New Zealand taxa) ([source](https://github.com/Wologman/Alita)) ([report](https://filedn.eu/l1723vRFnsquJMoK85UThX0/Alita_Windows_App/alita_v3_report.pdf))
* [Camera Trap Vehicle Classifier](https://github.com/agentmorris/camera-trap-vehicle-classifier) (classifies MegaDetector vehicle crops into car/bike/motorbike/quad) (2025)
* [Camera Trap Horse Classifier](https://github.com/agentmorris/camera-trap-horse-classifier) (classifies crops that SpeciesNet says are horses into packhorse/saddlehorse/free-ranging horse) (2025)
* [DeepForestVision](https://github.com/MNHN-OFVI/DeepForestVision) (classifier for African tropical forests) (2025)
* [PyrVision](https://github.com/ArnauCampanera/PyrVision) (YOLOv9e detector for 18 European mammals) (2025)
* [MegaDetector](https://github.com/agentmorris/MegaDetector) (human/animal/vehicle detector) (MDv1000 released in 2025)

### Last updated 2024

* The SDZG [Animl](https://github.com/conservationtechlab/animl) package includes several [models](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/161119248144), all trained in TF, all run on MD crops:
  * [Southwest US v3](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/251181548722) (26 classes, including human and empty) (2024)
  * [Southwest US extended v3](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/188389181940) (33 classes, including human and empty) (2023)
  * [Kenyan savanna v3](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/196933085878) (60 classes, including human and empty) (2024)
  * [Peruvian Amazon v1](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/196929943950) (43 classes, including empty) (2024) ([on Hugging Face](https://huggingface.co/Addax-Data-Science/Peruvian_Amazon))
  * [Peruvian Andes v1](https://sandiegozoo.app.box.com/s/9f3xuqldvg9ysaix9c9ug8tdcrmc2eqx/folder/265140166999) (53 classes, including human and empty) (2024) ([on Hugging Face](https://huggingface.co/Addax-Data-Science/Peruvian_Andes))
* [Hex-Data/Panthera AI model for Kyrgyzstan](https://huggingface.co/Hex-Data/Panthera) (EfficientNetV2L trained on MD crops for 11 class-/family-level categories) (2024)
* [TRAPPER AI model for 18 European mammals](https://huggingface.co/OSCF/TrapperAI-v02.2024) (YOLOv8-m detector) (2024)
* [Addax Data Science New Zealand Classifier](https://huggingface.co/Addax-Data-Science/New_Zealand_v1) (YOLOv8 classifier trained on MD crops for 17 New Zealand mammal/bird classes) ([documentation](https://addaxdatascience.com/projects/#2024-06-NZF)) (2024)
* [Addax Data Science Iran Classifier](https://huggingface.co/Addax-Data-Science/Iran_v1) (YOLOv8 classifier trained on MD crops for 14 Iranian mammal/bird classes) (2024)
* [OSU small mammal classifier for Ohio](https://huggingface.co/spaces/sowbaranika13/ohio_space) (for [AHDriFT](https://meridian.allenpress.com/jfwm/article/12/1/197/447665/Evaluation-of-the-AHDriFT-Camera-Trap-System-to) cameras) (TF, whole-image classifier(s) at the class and species levels) ([code](https://github.com/sowbaranika1302/ohio_classifier)) (2024)

### Last updated 2023

* [Addax Data Science Namib Desert Classifier](https://huggingface.co/Addax-Data-Science/Namib-Desert-v1) (YOLOv8 classifier trained on MD crops for 30 African mammal/bird classes) ([documentation](https://addaxdatascience.com/projects/2023-01-dlc/)) (2023)
* [Marburg Camera Traps](https://data.uni-marburg.de/handle/dataumr/246)  (EfficientNetv2 and ConvNext classifiers in TF2 for European mammals and birds) ([code](https://github.com/umr-ds/Marburg-Camera-Traps)) ([paper](https://inf-cv.uni-jena.de/wordpress/wp-content/uploads/2023/09/Talk-8-Daniel-Schneider.pdf)) (2023)
* [MegaClassifier](https://github.com/agentmorris/MegaDetector/tree/main/megadetector/classification#megaclassifier-instructions) (EfficientNet, PyTorch, runs on crops, several hundred output classes but really only ever used for a small set of classes in North America) (2023)
* MegaClassifier's close cousin, the "[IDFG classifier](https://github.com/agentmorris/MegaDetector/tree/main/classification#megaclassifier-instructions)" (EfficientNet, PyTorch, runs on crops, \~10 categories relevant to Idaho) (2023)
* [Rewilding Europe YOLOv8](https://huggingface.co/skylord/ReWilding-Europe-Yolov8/tree/main) (detector trained from YOLOv8m on 30 European species) (requires login, but is otherwise publicly accessible) (2023)
* [Mbaza AI](https://github.com/Appsilon/mbaza/releases/tag/v2.1.1) (primarily intended for use in the [Mbaza AI desktop client](https://appsilon.com/data-for-good/mbaza-ai/), but model weights are available as part of the release (gabon.onnx, ol_pejeta.onnx, and serengeti.onnx) ([code](https://github.com/Appsilon/mbaza?tab=readme-ov-file)) (all three models are whole-image classifiers AFAIK) (2023)
* [Goanna detector](https://github.com/agentmorris/unsw-goannas/releases) (available as a YOLOv5x6 detector (trained from MDv5a) and a YOLOv8x detector, five Australian classes) (dingo, fox, goanna, possum, quoll) (2023)
* [Tegu detector](https://github.com/agentmorris/usgs-tegus/releases) (YOLOv5x6 detector for tegus and a few other species in Florida, trained from MDv5a) (2023)
* [AI4GAmazonRainforest](https://zenodo.org/records/10042023) (PyTorch ResNet-50, runs on MD crops, 34 Amazon species ([class info](https://docs.addaxai.com/docs/reference/model-zoo/#CAM-AI4G-v1) + human + unknown) (2023)

### Last updated 2022

* [Small mammal classifier for Norway](https://zenodo.org/records/7142734) (TF, whole-image classifier, 8 classes including "empty") ([code](https://github.com/hannaboe/camera_trap_workflow?tab=readme-ov-file)) (2022)
* [SpSeg models](https://github.com/bhlab/SpSeg?tab=readme-ov-file#spseg-models) (TF classifier(s) that run on MD crops, 36 Indian species) ([code](https://github.com/bhlab/SpSeg)) (requires filling out a form, but access to model weights is granted automatically) (2022)

### Last updated earlier than 2022

* [MLWIC2](https://drive.google.com/file/d/1VkIBdA-oIsQ_Y83y0OWL6Afw6S9AQAbh/view) (TF, whole-image classifiers for (a) blank/non-blank, (b) 58 North American species) ([code](https://github.com/mikeyEcology/MLWIC2)) (2020)
* [Willi et al African Classifier](https://github.com/marco-willi/camera-trap-classifier/releases/tag/2.1) (TF1, whole-image classifier) (2019)
* [MLWIC](https://drive.google.com/file/d/1dY-49drRrSotFMHOOPZXrTgl5gqozGVL/view) (TF, whole-image classifier for North American species) ([code](https://github.com/mikeyEcology/MLWIC)) (2019)
* [Norouzzadeh et al. Serengeti Classifier](https://github.com/Evolving-AI-Lab/deep_learning_for_camera_trap_images?tab=readme-ov-file#2-running) (TF1, whole-image classifiers for blank/non-blank, species, and counting) (2018)


## Smart camera traps

### Smart camera traps I'm pretty sure have active deployments

#### The Sentinel (Conservation X Labs)

> <https://sentinel.conservationxlabs.com/>

> <https://conservationxlabs.com/sentinel>

Module that attaches to existing camera traps to provide connectivity and AI.

Not related to this [other smart camera trap also called "Sentinel"](https://www.publish.csiro.au/wr/WR22183).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/sentinel_500.jpg" width="500">

#### TrailGuard AI

> <https://www.nightjar.tech>

AI-enabled camera developed for anti-poaching and HWC applications.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image7.jpg" width="500">

#### Thylation Felixer

> <https://thylation.com/>

AI-enabled camera trap for automated invasive predator control in Australia.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/thylation-felixer.jpg" width="500">

#### Flox Intelligence

> <https://floxintelligence.com/>

AI-enabled camera trap with acoustic deterrent, used to deter wildlife from transportation corridors or human-wildlife conflict scenarios.  ([Story](https://www.alstom.com/press-releases-news/2026/5/alstom-and-flox-intelligence-revolutionise-rail-safety-launch-ground-breaking-trials-ai-system-protect-wildlife-railways-and-enhance-passenger-safety) about using Flox to deter wildlife from train tracks in Sweden.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/flox-header_1000.jpg" width="500">

#### Instant Detect

> <https://www.hack-the-planet.io/products/instant-detect/>

Connected camera that runs a human/animal detector on device, then transmits images via LoRa to a base station, which transmits images via Iridium.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/instant-detect-htp-700_700.jpg" width="500">

#### DeterCam

> <https://innovfactory.com/products/detercam-core-wildlife>

AI-enabled, connected camera for real-time deterrence (camera also has an audible alarm on it).  Not a lot of detail is available about the AI, but the docs say that "the DeterCam utilizes edge AI to accurately detect and classify 29 distinct animal species".

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/detercam_681.jpg" width="500">

#### Insect Detect

> <https://github.com/maxsitt/insect-detect>

AI-enabled, RPi-based camera trap for insect monitoring.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/insect-detect_1000.png" width="500">


### Smart camera traps that might not be available...

...either because they are no longer being produced, or because they were still conceptual prototypes as of the last time I updated this page.  Stuff gets moved into this category if I can't find anything online about it that's more recent than ~2 years old, if I moved your thing and I shouldn't have, <a href="mailto:agentmorris@gmail.com">email me</a>.

#### University of Idaho RCDS camera (no fancy name that I'm aware of)

> <https://www.iids.uidaho.edu/news.php?newsid=126>

AI-enabled camera with detection and classification capabilities.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/uidaho-ai-camera_800.jpg" width="400">

#### RobotEye Kapan

> <https://roboteye.ai> ([video](https://www.youtube.com/watch?v=jZWsryeafHo&t=2s&ab_channel=RobotEye))

AI-enabled camera trap designed for anti-poaching applications.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/kapan.jpg" width="500">

#### Behold

> <https://www.behold.cam/>

AI-enabled camera trap designed for backyard wildlife monitoring.  Still conceptual as of 2026.01, so still hard to say what this will be, or whether it will get made.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/behold-mock.jpg" width="500">

#### PoacherCam

> <https://www.panthera.org/conservation-technology/poachercam>

> <https://www.panthera.org/panthera-poachercam-closer-look>

Web page says: "Adapted from Panthera's previous camera traps, the PoacherCam has a groundbreaking new feature: its motion-triggered detection system can now instantly distinguish between people and animals—the world's first camera to do so." This was from a 2015 blog post, unclear what the status is.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image10_831.jpg" width="500">

## Manual labeling tools people use for camera traps

I've broken this category out into "tools that look like they're being actively developed" and "tools that are less active".  This assessment is based on visiting links and searching the Web; if I've incorrectly put something in the latter category, please <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">let me know</a>!

Not repeating items that were already included in the "AI-enabled" list above.  E.g., lots of people use Timelapse without AI, but I'm not including it in both lists.

### Review papers about labeling tools

Sneaking these in before I get to the list of actual labeling tools.  These aren't necessarily <i>just</i> about labeling tools, but if they're in this section, they at least contain a good review of labeling tools.

* Wearn, O., & Glover-Kapfer, P. (2017). <a href="https://www.wwf.org.uk/conservationtechnology/camera-trap.html">Camera-trapping for Conservation: a Guide to Best-practices</a>. WWF-UK: Woking, UK. ([pdf](https://www.wwf.org.uk/sites/default/files/2019-04/CameraTraps-WWF-guidelines.pdf))

* Young, S., Rode-Margono, J., & Amin, R. (2018). <a href="https://onlinelibrary.wiley.com/doi/full/10.1002/ece3.4464">Software to facilitate and streamline camera trap data management</a>: a review. Ecology and Evolution, 8(19), 9947-9957.

### Tools that appear to be online or were last updated >= 2021

#### eMammal (Smithsonian)

> <https://emammal.si.edu/>

Software package and Smithsonian-hosted storage. All labeling happens through their tool prior to upload. Data stored by Smithsonian, owned by individual data set owners, and released to collaborators upon request.

I've worked with a lot of camera trap data, and I will say that because the tool enforces consistent metadata at the time of labeling, in terms of organization and matching images to labels, data coming through eMammal is an order of magnitude cleaner than anything I've worked with from any other source. eMammal metadata is provided in the Camera Trap Metadata Standard (XML variant).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image13_580.jpg" width="500">

#### Carnassial (Cascades Carnivore Project)

> <https://github.com/CascadesCarnivoreProject/Carnassial>

Offshoot of TimeLapse2; both git pages acknowledge the divergence and refer to differing project requirements.

#### SPARC'd

> <https://github.com/CulverLab/sparcd>

Thick-client Java-based tool. Open-source.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/sparcd_1000.jpg" width="500">

#### Reconyx MapView

> <https://www.reconyx.com/software/mapview>

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image20_1000.jpg" width="500">

#### CameraSweet

> <https://smallcats.org/camerasweet>

Series of command-line tools for image organization and annotation used by the Small Wild Cat Conservation Foundation.

#### Zip Classifier

> <https://zip.org.nz/products-list/2022/5/zip-classifier>

Thick-client Windows tool for tagging camera trap images.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/zip-classifier_1000.jpg" width="500">

### Tools that appear to be less active

#### CPW Photo Warehouse

Thick-client (Windows) tool for image management, annotation, and spatial analysis.

> <https://cpw.state.co.us/learn/Pages/ResearchMammalsSoftware.aspx>

> <http://biodiversityinformatics.amnh.org/ml4conservation/animal-detection-network/species-identification-localization/>

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image15_654.jpg" width="500">

#### Vixen

> <https://github.com/vixen-project/vixen>

Open-source, multi-platform, thick-client (Python). As of 8/22, this appears to have been last updated in \~2019.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image18_1000.jpg" width="500">

#### Aardwolf2

> <https://github.com/yathin/aardwolf2>

> <https://sourceforge.net/projects/aardwolf/>

As of version 2, this is browser-based (but runs locally) (v1 was a thick-client app). Linux only.

As of 8/22, last update appears to be \~2017.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image16_975.jpg" width="500">

#### Camera Base

> <http://www.atrium-biodiversity.org/tools/camerabase/>

Thick-client tool for Windows.  As of 8/22, it looks like the last update (at least to the user guide) was in 2015.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image11.jpg" width="500">

#### Camera Trap Manager

> <https://github.com/benizar/cameratrapmanager>

".NET desktop application for managing pictures taken by automatic camera traps"

As of 8/22, the last update appears to have been \~2016.

### Non-camera-trap-specific labeling tools that people use for camera trap data

* [Adobe Lightroom](https://www.adobe.com/products/photoshop-lightroom/)
* [Exif Pro](http://www.exifpro.com)
* [digikam](https://www.digikam.org) ([code](https://github.com/KDE/digikam))

## Post-hoc analysis tools people use for camera trap data

* [camtrapR](https://cran.r-project.org/web/packages/camtrapR/index.html)
* [Presence](https://www.mbr-pwrc.usgs.gov/software/doc/presence/presence.html)

## Camera trap ML papers

### Tags in this section

As promised above, although I don't filter papers for this list based on whether they use stuff I've worked on, I <i>do</i> use this list as a way of tracking how those systems are being used.  So you will see the following tags throughout this section:

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)
![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)
![Video](https://img.shields.io/badge/-Video-orange)

The first tag ("Ecology Paper") is used to indicate that this paper isn't <i>about</i> camera trap AI, it just happens to <i>use</i> AI for camera traps.  With any luck, a few years from now, this kind of paper will be 99% of this list!  NB: there is a gray area around ecology methods papers that are clearly not about AI, but aren't <i>exactly</i> ecology papers (e.g. papers comparing camera traps to other forms of observation); I've included those in this tag.

The "Individual ID" tag is new as of the time that I'm writing this, in fact it's possible that someone already has a survey on papers that used AI-assisted individual ID for camera trap images.  If that exists, <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">email me</a>.  My goal is not to track the literature on individual ID, just to track papers that are pretty specific to camera traps, especially ecology papers that use AI-assisted individual ID in camera trap images.

If you have other tags you think I should be tracking here, <a href="mailto:agentmorris+cameratrapsurvey@gmail.com">email me</a>.

### Papers with summaries

#### <i>Papers from 2026</i>

<br/>**Parsons MA, Dellinger JA, Vercauteren KC, Lombardi JV, Young JK. Introduced wild pigs affect the foraging ecology of a native predator as both prey and scavenger. Wildlife Biology. 2026 Jan;2026(1):e01581.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We monitored cougars in an area with wild pigs to evaluate impacts on cougar habitat selection, diet, and feeding behavior, [and] to understand if scavenging by pigs affects cougar feeding behavior or kill rates. ... cougars selected for areas based on both landscape factors and prey density, but selection was stronger for native black-tailed deer ... than for pigs. We also documented that wild pigs, especially juveniles, were an important secondary prey item for cougars. Finally, we observed that wild pigs scavenged large prey items killed by cougars, which led to reduced feeding time by cougars at individual kills. However, wild pigs did not scavenge frequently enough to affect cougar kill rates."

Deployed cameras at cougar feeding sites in California, and also deployed cameras at 59 locations in the same area on a 3km grid to estimate background density.  Cameras were deployed from May 2021 to April 2023.  Used MD with a 70% confidence to eliminate blanks (version unspecified, but at a 70% confidence threshold, I hope it was MDv4!), reviewed images in Timelapse.


<br/>**Novoa FJ, Marín Á, Gálvez N, Almuna R. Records and activity patterns of an undescribed Lagidium in Andean temperate ecosystems of southern Chile. Mammalia. 2026 Jun 29(0).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They study the Wolffsohn's viscacha, a rare and relatively under-studied chinchilla.  They find detections that extend the known range northward and into higher altitudes in Chile.

Used MegaDetector (v5a implied by timing) via AddaxAI, with a threshold of 0.01.

"We report the first confirmed record of viscachas from La Araucanía Region, and our records significantly expand the current knowledge of the distribution of L. cf. L. wolffsohni in Chile, extending its known northern distribution by approximately 144km".


<br/>**Nawaz MA, Ahmad S, AlEssa G, Badrunnahar S, Chatziefthimiou AD, AlHajri S, Saqib Z, Alkhayat F. First empirical record of the sand cat (Felis margarita thinobius) in Qatar: resolving distribution, habitat preferences, and conservation needs. Frontiers in Conservation Science. 2026 May 28;7:1746427.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"The sand cat (Felis margarita) is one of the least studied desert-adapted small felids. The current extent of the species in its historic range is poorly understood, and the species’ presence has been particularly uncertain in the State of Qatar. In the present study, we deployed a total of 85 motion-triggered cameras across four study sites in Qatar from February 2022 to January 2025 (active period of 713 days) to fill the aforementioned knowledge gap." They found "...the first confirmed record of sand cat presence in Qatar based on systematic sampling, effectively resolving the long-standing uncertainty regarding the species’ occurrence in the country."

Used MegaDetector to remove blanks: "Each camera trap folder was first screened by EcoAssist to exclude false triggers, livestock, humans, and vehicles. The remaining photo data were uploaded to TrapTagger for species tagging."  I'm not sure they actually removed livestock this way; if they did, they didn't say what model they used for this or whether they literally used a hard threshold to remove livestock images.


<br/>**Antoniazzi R, Velasquez-C K, Menzel ER, Stage D, Hughes K, Andrade-Ponce G. Climbing the urban canopy: Camera trap insights into mammal activity and habitat use. Wildlife Society Bulletin. 2026 Mar;50(1):e70013.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Here, we assessed scansorial mammals and their diel activity patterns in the canopy, as well as the effectiveness of different camera trap orientations in tree crowns. We deployed 16 camera traps across ground and canopy strata at 5 sampling points in an urban green space and a residential neighborhood in a well-arbored town in the southeastern United States [Nacogdoches, Texas]."

TIL: "scansorial" refers to animals that are adapted for, or capable of, climbing.

Used MD via AddaxAI to remove blanks, reviewed images in Timelapse.

"Our surveys across urban green spaces and a nearby suburb revealed distinct patterns of vertical habitat use, in which southern flying squirrels were restricted to the canopy, fox squirrels were detected mainly in the canopy, eastern gray squirrels used both canopy and ground evenly, and raccoons were detected primarily on the ground with limited early-night canopy activity."  "Notably, camera traps in the canopy allowed us to document the presence of southern flying squirrels, a species overlooked in previous ground-based surveys in the same urban landscape."


<br/>**Adams TM. Coexisting with Change: Wildlife Responses to Invaded Forest Communities in Southeastern Michigan, Doctoral Dissertation, University of Michigan, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"I aimed to clarify how invasive plants influence habitat use and behavior of ... white-tailed deer and eastern coyote."  "Deer site use was positively associated with buckthorn cover and was greatest during the fall, possibly due to late season cover provided by buckthorn. Plant diversity was not correlated with deer site use. Deer browse was positively associated with honeysuckle, but not other invasive plants. Coyote site use was greatest in areas with buckthorn." "My findings suggest that deer and coyotes both appear to utilize invasive resources and indicate wildlife behavior within invaded habitat may be highly specific to the invasive plant species."

One camera was placed at each of 16 sites in Michigan.  Used MD to eliminate blanks.  MD version is unclear; the text says "v1.2.0", which is not an actual MD version number, and they use a 70% confidence threshold with the intention of being more conservative than prior work that uses a 90% confidence threshold with MDv4.  I'm somewhat confident that this work actually used MDv5, in which case a 70% threshold is very very very high.  Reviewed images in DigiKam after removing blanks with MD.


<br/>**Cardona LM, Brook BW, Buettel JC. Fear on the Landscape: How human activity shapes wildlife habitat use in protected areas in Tasmania. EcoEvoRxiv, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Here, we used time-to-event camera trap data from a large-scale survey in Tasmanian protected areas to investigate the influence of motorised (vehicles) and non-motorised (hikers, joggers, and cyclists) recreation on wildlife return times - the time between consecutive detections of the same species – during the warm and cold season."  "We found that more motorised and non-motorised events delayed Tasmanian devil return times in both seasons. For herbivores, all species showed longer return times under motorised activity irrespective of season, whereas non-motorised activity had no significant effect on wallabies during the cold season."

119 cameras in Tasmania, along gravel/dirt roads.  Removed blanks and separated animals/vehicles with MDv5 at a confidence threshold of 50%.

<br/>**Dimitriou A, Benson-Amram S, Gaynor K, Burton C. The effect of outdoor recreation on mammal habitat use and diversity revealed by COVID-19 closures. bioRxiv. 2026:2026-04.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We leveraged a natural experiment, in which two adjacent PAs were closed to the public for different durations during the COVID-19 pandemic. Using detections from 39 camera traps in Joffre Lakes and Garibaldi Parks, Canada, from 2020-2022, we examined how recreation influenced mammal habitat use and diversity. Bayesian regression showed weak evidence that, when recreation was higher, detections declined for black bear, mule deer, and marten, while detections of bobcat and hoary marmot shifted closer to trails. Accumulation curves revealed that species richness and diversity were higher in the closed vs. open PA in 2020. ... However, diversity did not decline consistently despite increases in recreation in 2021 and 2022. Notably, several rare species were only detected in the lower-recreation PA, suggesting they may be filtered out of the higher-recreation PA."

Used MD to separate humans/vehicles from blanks.


<br/>**Larson CL, Bloom TD, Egan A, Farris T, Gersh K, Merigliano L, Owen C, Seidler R, Turner H. Neighbors to nature: A case study of recreation-wildlife co-existence in the Greater Yellowstone Ecosystem. Conservation Science and Practice. 2026:e70263.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We monitored medium to large mammal and human activity to assess impacts of recreation and inform management, deploying 27 trail cameras along multi-use non-motorized recreational trails for 2.5 years
in a heavily used area within the Greater Yellowstone Ecosystem, USA. A diverse mammal community coexists alongside intense recreational use, and while many species do not appear to respond negatively to current levels of
recreation, moose showed temporal avoidance and elk showed both temporal and spatial avoidance of recreation. Foot traffic—including hiking, skiing, and snowshoeing—had a stronger negative effect on wildlife than other activities, while some species overlapped with high levels of cyclist and dog activity."

Used MD (version unspecified) to separate humans/blanks/vehicles/animals, with a 75% threshold (which is very high for MDv5, so I'm hoping that was MDv4).  They found that almost all images with a human and a vehicle were cyclists, so they treated human+vehicle classifications as cyclists, and human-only classifications as hikers.  Species classification was done on Zooniverse, with expert review in cases where there was not a clear Zooniverse consensus or where the Zooniverse consensus was "unknown".


<br/>**Trepel J, Atkinson J, Le Roux E, Abraham AJ, Aucamp M, Greve M, Greyling M, Kalwij JM, Khosa S, Lindenthal L, Makofane C. Large herbivores are linked to higher herbaceous plant diversity and functional redundancy across spatial scales. Journal of Animal Ecology. 2026 Jan;95(1):230-42.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)


"...we investigated the effects of large herbivores along a gradient of trophic complexity ... and herbivory intensity ... in 10 reserves in the savanna biome in South Africa. We found higher total plant species richness, driven by higher herbaceous (but not woody) plant species richness, in areas with higher herbivory intensity across multiple scales. While herbivores had no significant relationship with plant functional richness, we observed higher functional redundancy at all scales in areas more frequently visited by herbivores." ... "Our results suggest that restoring large herbivore populations can be expected to promote herbaceous plant diversity and ecosystem resilience."

They surveyed five sites in each of 10 reserves (50 sites total), with a camera at each site for >1 year.  Used MDv5 via EcoAssist with a threshold of 0.2 (huzzah!), then reviewed the remaining images in DigiKam.


<br/>**Holmes HA, Specht HM, Bate LJ, Smucker K, McCormack C, Staab C, Franklin TW, Bachen D, Maxell B, Begley AJ, Millspaugh JJ. Combining non-invasive survey methods increases cumulative detection probability for breeding harlequin ducks Histrionicus histrionicus. Wildlife biology. 2026 Mar:e01610.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)


"Population monitoring of harlequin ducks on their breeding streams ... has historically relied on ground-based footsurveys (GBS) ... . We quantified the detection probability of GBS and compared it to ... eDNA and camera traps for detecting breeding harlequin ducks. ... Both eDNA and camera traps proved effective in detecting harlequin ducks, particularly when replicated across space or time. It is important to note that eDNA and camera traps only provide presence/absence data, while GBS provides relative abundance. Combining methods proved particularly effective; we estimated a cumulative detection probability > 0.95 for a single-day survey effort by collecting eDNA samples spread throughout a stream reach in tandem with a GBS."

Study area was in Idaho/Montana, along 5km-8km stretches on 10 streams.  Two cameras (one timelapse, one motion-triggered) were placed each river mile, so somewhere around 50 total camera sites (100 total cameras).  Used MDv5a with a confidence threshold of 0.5, reviewed images in Timelapse.

Breaking the fourth wall: I know anecdotally that this was a tough case that required augmentation and pretty extensive RDE.


<br/>**Ringwaldt EM, Buettel JC, Carver S, Brook BW. Epidemiological Dynamics of a Visually Apparent Disease: Camera Trapping and Machine-Learning Applied to Rumpwear in the Common Brushtail Possum. Integrative Zoology. 2026 Jan;21(1):116-28.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We visually classified images of rumpwear clinical signs in 6908 individual possums collected from a 3-year camera trapping network. Our results revealed that: (1) adults were twice as likely to show signs of rumpwear compared to young possums; (2) rumpwear occurrence increased with the relative activity of possums at a site; and (3) prevalence of rumpwear was seasonal, being lowest in May and highest in December." ... "Additionally, a CNN was trained to identify rumpwear."

For training and running their classifier, they used MD and resampled crops to 384x384; they trained on ~8k total crops.  They used EfficientNet-v2 in Keras for the classifier.


<br/>**Paton AJ, Flett I, Pauza M, Brook BW, Buettel JC. Did curiosity kill the cat? The impacts of aerial baiting and Felixer deployment on feral cat populations on Three Hummock Island, Tasmania. Wildlife Research. 2026 Jan 27;53(2):WR25057.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"This study aimed to evaluate the effectiveness of lethal aerial baiting and Felixer grooming traps in reducing feral cat activity on Three Hummock Island, Tasmania, to support the establishment of a hooded plover stronghold."  "A network of 20–60 camera traps, operating over 37,175 trap days during 2019–2024, was used to monitor changes in feral cat activity and site usage." "Felixers were effective in reducing feral cat activity with minimal intervention, whereas aerial baiting alone had limited impact."

Used MD to remove blanks, MEWC (presumably the [Tasmanian classifier](https://huggingface.co/Addax-Data-Science/Tasmanian_vertebrates), though this isn't specified) to classify species.

The cats in their study area were too similar to identify individuals, but they manually reviewed images for evidence of a kinked tail as a marker of genetic diversity.

Study code is [here](https://github.com/AlexJPaton/ThreeHummock).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/paton-2026_1172.jpg" width="600">


<br/>**Yamashita TJ, Tanner AM, Tanner EP, Scognamillo DG, Tewes ME, Young Jr JH, Lombardi JV. At the intersection of soundscapes and roads: Quantifying anthrophony's influence on wildlife crossing structure use. Ecological Applications. 2026 Jan;36(1):e70192.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Examined the relationship between anthropogenic noise and wildlife crossing use by opossums at five crossings in Texas, using camera traps and acoustic recorders.  Found that "opossums spent more time at WCSs when it was quieter on average and were more likely to successfully cross through a WCS when there was less vehicle noise."

Used MD (presumably MDv5a) with thresholds of 55% for animal/person/vehicle, and 60% for empty (I'm not sure exactly what that empty threshold refers to, I think that means in practice they used a threshold of 40% for all categories, after a somewhat faster initial review with 55% thresholds).  Used Timelapse for image review.


<br/>**Notario Rincon D, Muñoz A, Barrientos R, Gaytán Á, Cano L, Quiles P, Sánchez L, Redondo A, Cisneros A, Bonal R. Disentangling Multitrophic Interactions: How Vegetation Cover, Wild Boar, Deer, and Predators Shape Rodents Activity and Acorn Dispersal. Integrative Zoology. 2026 Mar 26.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We combined camera trapping and piecewise structural equation modeling to evaluate how vegetation structure, carnivores, deer, and wild boars influence rodent activity and their role as seed dispersers. Rodent activity increased with shrub density, as they find protection under vegetation cover. However, at a finer scale, rodent activity was unrelated to carnivore records. ... While wild boars had a direct negative effect on rodent activity ..., deer had no effect on rodents. Unlike wild boars, deer do not trample and root in the soil, destroying burrows and even predating rodents. Most acorns were dispersed under shrubs by rodents, and the effect of rodent activity on dispersal distances was entirely mediated by vegetation cover. By explicitly separating the effects of different large-sized mammals, our study identifies wild boars as the main disruptor of mice activity and rodent-mediated seed dispersal."

Used MD for blank removal (version/threshold unspecified), reviewed images in XnView MP.


<br/>**Boer-Cueva M, Bombieri G, Centomo E, Partel P, Dorigatti E, Ferraro E, Greco I, Rovero F, Salvatori M. Hunting and Outdoor Recreation Affect Large Herbivore Activity Patterns More Than Natural Predators in a Human-Dominated Landscape. Ecology and Evolution. 2026 Feb;16(2):e73033.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Study the impact of hunting and wolves on red deer space use in the Italian Alps.  Find that "behavioural constraints imposed by humans on red deer, coupled with the cursorial predatory strategy of wolves, likely limit the possibility of wolf avoidance by red deer. In human-dominated European landscapes, human disturbance can therefore override natural predator–prey dynamics, reshaping behavioural landscapes and potentially increasing predator and prey spatiotemporal co-occurrence.".

Placed camera traps at 42 sites between 2020 and 2024 (6,883 camera-trap-days).  Used Wild.AI, "hosted on a platform maintained by the University of Florence" to separate blank/human/animal/vehicle images, then classified species manually.  I'm not <i>technically</i> sure that Wild.AI uses MegaDetector, but I'm comfortable using the "MegaDetector" tag here based on that description, since I'm like 99.98% sure.


<br/>**Schille L, Poirier V, Raspail F, Chaumeil P, Bordenave P, Herrault PA, Paquette A. Urbanization drives dietary specialization in insectivorous bird communities: insights from a multi-prey cafeteria experiment monitored by innovative cameras. bioRxiv. 2026:2026-02.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Study the impact of urbanization on bird biodiversity at urban edges in Montreal, specifically aim to assess the mechanisms driving the decline in avian biodiversity along the urbanization gradient.  Used both natural environments and controlled study areas "cafeterias".  Studied both avian and prey (insect/arthropod) biodiversity at 24 study plots.  "We found a strong decline in avian biodiversity and in the availability of high-quality prey along the urbanization gradient, with a convergence toward generalist dietary traits. Yet, the avian biodiversity loss was buffered by canopy cover and tree diversity. Impervious surfaces, canopy cover, local vegetation cover, and lepidopteran abundance were key drivers of the composition of foraging communities observed at cafeterias."

Studied vocalizing birds with AudioMoths and BirdNET.

In the cafeteria sites, they used custom cameras to monitor predation events.  Cameras were time-triggered.  They used MD through EcoAssist, with a confidence threshold of 2%, to remove empty images.  Species identification was manual.


<br/>**Schillé L, Poirier V, Raspail F, Chaumeil P, Bordenave P, Herrault PA, Paquette A. From bird communities to trophic interactions: successive ecological filters decouple potential and realized insectivory in urban environments. bioRxiv, 2026 Feb 25.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We used 25 plots distributed along a controlled urbanization gradient in Montreal, Canada. We combined acoustic monitoring of insectivorous bird communities, arthropod surveys, and camera-monitored cafeteria-like experiments deployed on trees to quantify trait-based potential insectivory, realized insectivory through direct foraging interactions, natural prey availability and prey selection among three arthropod guilds (lepidopteran larvae, spiders and ants)."

"Our results show that realized trophic interactions emerge through successive ecological filters rather than directly from community composition: environmental conditions restructure bird communities and prey availability, subsequent foraging filters determine which species actively participate, and prey selection governs which guilds are consumed. Predicting ecosystem functioning in cities therefore requires considering not only biodiversity patterns but also the ecological processes linking community composition to realized trophic interactions."

Because they were monitoring behavior, rather than presence, they didn't use traditional cameras, rather they deployed "custom-built near-continuous" cameras at 73 trees across 25 plots in Montreal.

Used MD through AddaxAI (then EcoAssist) to remove blanks (2% confidence threshold).  MDv5 implied by timing.


<br>**Raynes T, Brookes O, Haucke T, Bösch L, Crunchant AS, Kühl H, Beery S, Mirmehdi M, Burghardt T. Deep in the Jungle: Towards Automating Chimpanzee Population Estimation. International Conference on Pattern Recognition 2026 Aug 3 (pp. 140-155). Cham: Springer Nature Switzerland.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Compared two approaches - [Dense Prediction Transformers](https://github.com/isl-org/DPT) (DPT) and [Depth Anything](https://depth-anything.github.io/) (DA) - to monocular depth estimation in camera trap videos.

Worked with 220 camera trap videos from 65 locations in Cote d'Ivoire.  A reference video with known distances marked is recorded at each location, and experts reviewed every video to estimate depth based on the reference video.

Used MD to crop animals, then used SAM to get instance masks, then used DPT/DA to estimate depth.  Found that DPT provided better depth, although DA provided more fine-grained detail.  Using DPT gave abundance estimates "well inside the uncertainty cone of CTDS".

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/raynes-2026-depth_1000.jpg" width="500">


<br/>**Sharpe CR, Hill RA, Diggins SY, Stephens PA. Camera trapping for small mammals: the case of a non-native shrew. European Journal of Wildlife Research. 2026 Feb;72(1):20.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Investigated the optimal bait strategy to maximise small mammal detections in the Northeast of England within the currently known range of the non-native greater white toothed shrew ... We found no significant difference in the probability of detection of small mammal species by bait type, but there were greater numbers of captures of shrew species at traps baited with mealworms. We conclude that the use of bait is associated with a greater number of captures for all small mammal species observed compared to non-baited traps."

Used small baited boxes, deployed 12 cameras at each of eight sites (108 unique locations total).  Used MammalWeb (which used MegaDetector) to process images, assessed a subset of sequences to evaluate MD performance, found that "Of sequences that Megadetector classifies as containing ‘Nothing’ (936 sequences), there were only 18 in which C.S. alternatively identified an animal".  (Breaking the fourth wall: I'm pleasantly surprised by this!  I'm usually quite cautious about encouraging anyone to use MD for small animal cameras.)  All that said, these boxes are not super-prone to false positives, so MD only reduced their total number of sequences from ~50k to ~47k.  MD version unspecified, but the threshold of 0.1 implies MDv5.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/sharpe-small-mammals-2026_1000.jpg" width="500">


<br/>**Hughes C, Caouette A, Lorentz B, Scherger J, Becker M, Harrison WC. Lessons Learned for Using Camera Traps to Understand Human Recreation: A Case Study from the Northern Rocky Mountains of Alberta, Canada. Land. 2026 Jan 7;15(1):120.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Experience report on their use of camera traps to monitor recreation activity in a large area in the Rocky Mountains of Alberta, spanning several parks.  Deployed 60 cameras from 2021 to 2023, totaling ~650k images.  Used WildTrax for image review, and used MDv5 within WildTrax.

Found some challenges in assessing recreational activity, e.g. "...inconsistent numbers of inbound and outbound images tagged. This means some recreationists likely have routes that are unknown to us and therefore not monitored with a camera; that they were traveling too fast (i.e., on a mountain bike, by horse, or in a vehicle) to be detected by the camera; or purposefully avoided detection by the camera."

<i>Dan steps aside to email the authors about the [camera trap vehicle classifier](https://github.com/agentmorris/camera-trap-vehicle-classifier) and SpeciesNet...</i>

<i>...and we're back.</i>


<br/>**Shapira O, Izhaki I, Zemah-Shamir S, Malkinson D. How Pastoral Are Pastoral Landscapes? Scavenger Assemblage Structure in Human-Dominated Landscapes: A Case Study From Mediterranean Pastures. Ecology and Evolution. 2026 Jan;16(1):e72839.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

They conduct an "in situ “cafeteria” field experiment" (awesome phrase) in Israel, to assess scavenger activity when domesticated carrion (cattle) and native carrion (boar) are placed in both pastoral and non-pastoral landscapes.  Monitored predator activity with camera traps; found that foxes preferred native species, other predators exhibited no preference.  Deployed 14 camera traps for up to 14 days, capturing one still plus a 30s video.  Used MegaDetector with a 20% confidence threshold on images and videos, reviewed in Timelapse.


<br/>**Hitchcock K, Tollington S, Yarnell R W, Williams LJ, Hamill K, Fergus P. Optimizing the Accuracy and Efficiency of Camera Trap Image Analysis: Evaluating AI Model Performance and a Semi-Automated Workflow. Remote Sensing, 18(3), 502. https://doi.org/10.3390/rs18030502. 2026.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the Conservation AI UK mammals model, find that "Initial ... model outputs demonstrated high precision (>0.80) for foxes and hedgehogs but low recall (<0.50) for hedgehogs. Following retraining, AI model performance improved substantially. However, discrepancies between AI and human classifications remained statistically significant, indicating that human accuracy still outperformed that of the AI model. Recall scores for hedgehogs also remained low despite these improvements."

Work with data from 494 camera traps in the UK, totaling ~851k images.  Used Timelapse to create ground truth for all the images that were sent to Conservation AI.  Found that accuracy went up with site-specific training, though I couldn't find details about how that training worked.  Also propose a MegaDetector + Conservation AI workflow (using MD for blank elimination, not for cropping), but evaluating that workflow is outside the scope of this paper.


<br/>**Gaya HE, Jorge MH, Jorge LA, Ruder MG, D’Angelo GJ, Chandler RB, Chamberlain MJ. White-tailed deer population declines in a high-prevalence chronic wasting disease region of Arkansas, USA. PloS one. 2026 Jan 7;21(1):e0340070.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We collected data from 243 camera traps and deployed GPS-collars on 131 adult deer to monitor population dynamics. ... Deer densities declined at all three study sites .. These findings suggest that CWD can negatively impact deer populations through direct reductions in density, but additional research is needed to determine if additional factors contributed to these declines. Furthermore, our findings suggest the populations we studied are not sustainable under current harvest regulations."

Used MegaDetector to eliminate blanks, and used MegaClassifier (!) to identify species.  Also trained a YOLO object detector to classify sex/age and the presence of tags/collars (details not provided, and it's not made clear why they trained a detector for sex/age rather than a classifier).


<br/>**Liu X, Yang X, Zhou J, Li X, Guo Z, Yang J. Patterns of Avian Frugivory in Beijing's Urban Forest Across Multiple Temporal Scales. Ecology and Evolution. 2025 Dec;15(12):e72699.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

"...we employed arboreal camera trapping to investigate the temporal patterns of bird–fruiting tree interactions across hourly to annual time scales in three urban forest sites in Beijing, China. We captured 618
independent frugivory events involving 19 bird species and 12 fruiting tree species from 584,886 images recorded in 12 months. Large-scale temporal events like fruiting phenology and bird migration had primary effects on the seasonal patterns of frugivory events, while site conditions, including fruit tree diversity and human activities, significantly affected the monthly and diurnal patterns. The structure of the interaction network also reflected the effects of these factors. Our results show that maintaining consistent fruit availability and minimizing human disturbances are critical for sustaining avian frugivory in urban forests."

35 cameras total across three sites, pointing inward at trees, captured three photos and a 10s video.  Used MegaDetector for blank elimination, reviewed behaviors in videos in Timelapse.  If I'm reading their description right, they manually reviewed 1% of images from each monitoring site, and adjusted their MD threshold to ensure 95% recall.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/liu-frugivory-2026_1000.jpg" width="500">


<br/>**Yousif H, Al-Milaji Z. Image classification and object detection complexity optimization: Exploring deep learning models on camera trap and surveillance clips. Results in Control and Optimization. 2026 Jan 3:100654.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose the use of an ensemble of CNNs to classify images in a sequence, where different images in the sequence might be passed to different models based on image properties (particularly animal size).  They don't do an explicit detection step, rather they look at the statistics of an initial CNN to determine the appropriate resolution model for each image.

Evaluate on Missouri Camera Traps, as well as surveillance videos.

Their initial CNN (for choosing CNN resolution) is AlexNet trained on Snapshot Serengeti.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/yousif-objectness-2026_1000.jpg" width="500">


<br/>**Sha L, Tian Y, Zhang J. GDP-CT: Grouped data pruning for camera trap. Expert Systems with Applications. 2026 Mar 1;299:130234.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose a data selection strategy for training camera trap AI models.  Evaluate on Caltech Camera Traps and iWildCam.  Remove blanks with MDv5a.  Sample images for training based on both a maximum number of images per category and a desired distribution across locations.  Train ViT-S/14 with DINOv2 weights, compare their pruning approach to baselines (at the same total data volume), e.g. random selection.  Find substantial F1 improvement when using their image selection method.


<br/>**Ploquin OA, Basso O, Ndlovu M, Prugnolle F, Caron A, Munzamba M, Porovha E, Nkomo K, Corbel G, Arnathau C, Boissière A. Using social network analysis and non-invasive antibody detection to explore pathogen exposure in wildlife communities. bioRxiv. 2025:2025-12.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Survey 14 water holes in Zimbabwe with camera traps, also collect fecal samples to monitor the presence of foot-and-mouth disease antibodies in herbivores.  The conclusion is methodological, not ecological, i.e. their goal is to demonstrate that fecal sampling with antibody screening can facilitate disease monitoring.

Used two cameras at each site, operated 15 days per onth over a year, with 1-minute timelapse recordings during the day and motion triggering at night.  Used MegaDetector in TrapTagger to eliminate blanks, reviewed images in TrapTagger.


<br/>**Markoff M, Bengtson SH, Ørsted M. Vision Transformers for Zero-Shot Clustering of Animal Images: A Comparative Benchmarking Study. IET Computer Vision, November 2026.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Evaluate five ViT architectures for clustering; conclude that DINOv3 with t-SNE provides near-supervised-level performance in an unsupervised framework.  Use MDv1000-redwood for cropping, then cluster crops.  Used almost every camera trap dataset on LILA (23 projects), ended up with ~139k crops.  Initially classified with SpeciesNet, though it's not clear to me why, since they already had labels from LILA.  An expert reviewed all the labels in any case. 

Compared:
* CLIP, SigLIP, DINOv2, DINOv3, and BioCLIP 2 for feature generation
* UMAP, t-SNE, PCA, Isomap, and Kernel PCA for dimensionality reduction
* DBSCAN, HDBSCAN, Hierarchical Clustering, and GMMs for clustering

Found that DINOv3 outperformed other embedding spaces, t-SNE outperformed other dimensionality reduction approaches, and HDBSCAN outperforms DBSCAN.


<br/>**Bolduc D, Fauteux D, Genest MA, Legagneux P. Speeding up image annotation and AI-model training for wildlife images. Ecological Informatics. 2026 Jul 9:103926.

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose a pipeline for rapid semi-automated labeling of camera trap images for training custom models.  The pipeline uses MegaDetector to eliminate blanks and localize objects, Timelapse to label images, and - if you want to train a segmenter - generating bounding contours with SAM3.  Evaluate on a small-animal dataset, which (breaking the fourth wall) is IMO a good use case for this, since MD is hit-or-miss on small animal cameras.  They also specifically discuss the speedup they get from connecting a StreamDeck handheld media controller to Timelapse.

Code is [here](https://github.com/DavidBolduc/From_images_to_YOLO_pipeline).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/bolduc-2026_673.jpg" width="500">


<br/>**Zampetti A, Santini L, Baltzinger C, Beirne C, Bowler MT, Cedeño-Panchez BA, Ferreiro-Arias I, Forget P-M, Guilbert E, Kemp YJM, Paltrinieri L, Ortiz I, Peres CA, Scabin AB, Benítez-López A. Introducing TropiCam-AI: An automated classifier of Neotropical arboreal mammals and birds from camera-trap images. Methods in Ecology and Evolution. 2026.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Train ConvNeXt-Base on 84 taxa of arboreal taxa from South America.  Incorporate taxonomic fallback into their analysis, analogous to SpeciesNet.  Trained on ~85k images and ~26k videos from camera traps, and ~100k  images from iNat (seven categories came only from iNat).  Used MDv5 with a threshold of 0.8 for training (0.2 for inference), classified crops.  Split at the sequence level, rather than the camera level.  Used a rollup classification threshold of 0.75.  Model is available in AddaxAI, code is [here](https://github.com/andrewzamp/TropiCam-AI).


<br/>**Granados A, McDonald Z, Le C, Cohen B, Stoner D. Illuminated landscapes: urbanization’s influence on predator and prey behavior. Urban Ecosystems. 2026 Apr;29(2):82.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Using data from 61 camera trap stations in two contrasting urban landscapes in California, USA, we examined the influence of multiple anthropogenic factors on the diel activity of an apex predator (puma), a mesocarnivore (bobcat), and an ungulate prey species (mule deer). We quantified the effects of artificial light at night (ALAN), proximity to noise pollution, moonlight intensity, and co-occurring wildlife on nighttime habitat use."

"Pumas and bobcats were less active in areas with more ALAN. Pumas also avoided areas of high human use but were more active where mule deer were present. In contrast, mule deer increased nighttime activity in artificially illuminated areas while avoiding noise and bright moonlight, consistent with predictions under the human shield hypothesis."

Processed 35,416 trap days through MD via WildePod, reviewed non-empty images manually on WildePod.


<br/>**Brundage D. Generating Synthetic Wildlife Health Data from Camera Trap Imagery: A Pipeline for Alopecia and Body Condition Training Data. arXiv preprint arXiv:2603.26754. 2026 Mar 23.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This paper's goal is to use synthetic data to train an alopecia classification model for eight North American mammals.  They use Gemini 3.1 Flash Image (aka Nano Banana 2) to generate images where body condition and alopecia state are modified from a real image of a healthy animal.  They use MDv4 to detect the region of the image that <i>should</i> be modified, and if there is too much modification outside the mask, that's considered a case that's likely to be an incorrect scene modification.

They train a classifier using a frozen DINOv2 backbone, and they do a sim-to-real transfer experiment using 25 images from camera trap forums where participants identified likely disease states, and got good results (but YMMV, that's a small dataset).

Synthetic data is [here](https://huggingface.co/datasets/BrundageLab/synthetic_wildlife_health).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/brundage-synthetic-2026_1000.jpg" width="500">


<br/>**Picek L, Straka J, Jirik M, Belotti E, Duľa M, Krausová J, Bojda M, Cermak V, Bufka L, Dvořák R, Hrdý L. Czechlynx: A dataset for individual identification and pose estimation of the eurasian lynx. Scientific Data. 2026 Feb 24.**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They describe a dataset of ~40k camera trap images of ~319 individual lynx with segmentation masks, identity labels, and skeletal decompositions.

Some of the original data was stills, some was video; they used MDv5 to choose the first and last frames with detections &gt; 0.7 from each video, plus three frames in between with large boxes.

They also describe a pipeline for generating synthetic images (with Unity, not with LLMs).

Dataset is [here](https://zenodo.org/records/17592004).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/picek-czechlynx-2026_1200.jpg" width="600">


<br/>**Potash AD, Jones M, Kirkland M, Cole J, Hart K, McCleery R. Not So Fatal Attraction: Captive Female Burmese Python Lures Do Not Improve Wild Python Detection. Southeastern Naturalist. 2026 May;25(2):191-200.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assess whether female pythons in pens can be used to lure male pythons in the Everglades.  Monitor pens with camera traps.  Collected 3.6M images from six sites (three lure, three control), four cameras at each site, found four pythons.  Results wrt the effectiveness of the lure were inconclusive; females may not have produced the same pheremones in captivity that they would in the wild.

Images were on one-minute timelapse (because pythons don't reliably trigger PIR sensors).  Processed images with MDv5 and Timelapse.  Confidence threshold unspecified. Snakes are not MDv5's favorite; I hope the threshold they used was very low!


<br/>**Beltrán Francés V. The role of anthropogenic factors on moor macaque (Macaca maura) occupancy and activity patterns in Sulawesi (Indonesia). Doctoral dissertation, Universidad Veracruzana. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"The primary objective of this thesis was to examine how anthropogenic habitat modification predicts intraspecific variation in occupancy and activity patterns of moor macaques across their entire distribution, and to develop a targeted survey protocol combining camera traps and passive acoustic monitoring (PAM) to improve detection rates and enhance primate population monitoring in the wild."

On camera height: "...macaques were detected significantly better by camera traps located at 30cm and configured with high sensitivity. Moreover, camera traps located at 50cm and 70cm negatively affected moor macaque detectability."

On remote monitoring vs. manual surveys: "camera traps and PAM outperformed point transects, regardless of habitat type. After equalizing survey time between methods, I found that detections were
greater on point transects in surveys shorter than one day, but camera traps and PAM equalized their performance with two survey days".

On occupancy: "macaque occupancy was higher when the forest cover in the landscape was higher, while Human Footprint Index negatively affected species occupancy".

On human avoidance: "macaques responded to the presence of humans and dogs using temporal activity shifts rather than spatial avoidance".

Processed camera trap images with MDv5a via Agouti.  Used DeepAudioSegmenter with a custom macaque model for the ARU data.  Took a cautious approach, and reviewed all the blanks too, but stated "Despite [the fact that] I reviewed all the sequences, the model helped annotate each sampling location [faster] than with manual annotation as I only visually reviewed the sequences and I did not have to annotate all the blank sequences".


<br/>**Lamb CT, Chow E. Wildlife responses to nonmotorized recreation in the Southern Canadian Rockies: a multiscale analysis near Fernie, BC. Journal of Mammalogy. 2026 Jun 1.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We assessed the responses of large mammals to nonmotorized recreation near Ferni [BC], using ... 66 camera traps and GPS telemetry from 21 grizzly bears."

"Elk showed the strongest avoidance, with reduced presence on recreation trails and a marked shift toward low-use periods. In contrast, Moose and Mule Deer were more frequently detected on or near recreation trails. Grizzly bears consistently avoided areas adjacent to recreation trails in GPS movement data and camera detections but were detected on recreation trails more than nearby wildlife trails suggesting that when they do move through the trail network they do so on recreation trails."

Processed camera trap data with MD via WildTrax, reviewed non-blank images manually.

Analysis code is [here](https://github.com/ctlamb/MtFernie_RecreationEcology).

Images are reported as publicly available on WildTrax at links [1](https://portal.wildtrax.ca/home/camera-deployments.html?%20sensorId=CAM&projectId=998), [2](https://portal.wildtrax.ca/home/camera-deployments.html?%20sensorId=CAM&projectId=998), [3](https://portal.wildtrax.ca/home/camera-deployments.html?%20sensorId=CAM&projectId=1971), [4](https://portal.wildtrax.ca/home/camera-deployments.html?%20sensorId=CAM&projectId=2626), but as of 2026.06 this does not appear to be the case.


<br/>**Brown L, Mantyka-Pringle C, Potié J, Savage P, Hornseth M, Fisher JT. Asymmetric niche partitioning in large omnivores in response to anthropogenic disturbances within subarctic ecosystems. Journal of Animal Ecology, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"In this study, we used data from wildlife cameras deployed at 194 sites in central Yukon during 2020–2023 to determine whether anthropogenic disturbances facilitated, or disrupted, spatiotemporal niche partitioning in American black bears and grizzly bears."

"Grizzly bears modified their diel activity pattern in the higher-disturbance landscape during the afternoon, presumably to avoid interactions with humans."

"Anthropogenic disturbances constrained grizzly bears to the lower-disturbance landscape. Black bears could take advantage of reduced competition and partially fill the spatiotemporal niche of grizzly bears, but our results did not show that black bears concentrated their activity in areas avoided by grizzly bears. The displacement of grizzly bears may lead to shifts in prey populations or vegetation communities, with unknown consequences for ecosystem structure."

Processed images through MD, reviewed in Timelapse.  Used a confidence threshold of 0.75, which is extremely high for MDv5... I hope it was MDv4!


<br/>**Ross I, Mallory ML, Rock JC, Gutowsky SE. Utility of camera traps for evaluating temporal and spatial patterns in predator presence at burrowing seabird colonies. Avian Conservation and Ecology. 2026 May 28;21(1).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We used motion-triggered camera traps to monitor predator presence and behavior at a Leach’s Storm-Petrel colony on Country Island, Nova Scotia, Canada over two full breeding seasons (2023 and 2024)."  The goal was to assess whether camera traps could adequately capture relevant ecological phenomena in an area that has been historically inaccessible in the winter.  Found that "camera traps can effectively quantify predator communities, detect interannual and seasonal patterns in activity, and identify spatial hotspots of predation pressure at remote seabird colonies."

Captured ~120k images, processed 2023 images in Camelot, and 2024 images in WildTrax.

Report a false trigger rate (for the cameras, not AI) of 31%.  Used MDv5 through WildTrax.  They report moderate benefit from AI: "While MegaDetector often misidentified frames containing petrels as empty due to the birds’ small size, it was relatively straightforward to verify all images flagged as empty before continuing to annotate the remaining images."  Confidence threshold unspecified re: "flagged as empty".  

Breaking the fourth wall: overall this sounds like an AI fail to me, but I like their optimism.


<br/>**Penno ZP, Bates AE, Dudas SE. Wildlife use of temperate intertidal habitats across tidal and diel gradients. Estuarine, Coastal and Shelf Science. 2026 May 21:109998.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We deployed 39 unbaited camera traps along intertidal shorelines in Barkley Sound, Vancouver Island, British Columbia, from March to December 2024 to characterize taxonomic composition, behavior, and temporal patterns of wildlife use."  "These results demonstrate that temperate intertidal habitats support diverse terrestrial and avian taxa and function as both foraging areas and movement corridors within coastal environments."

Images were processed through MD using the [Migrations](https://migrations-app.com) platform, with a threshold of 0.75 (which seems high!).  Migrations is described as "developed for the WildCo lab and Fisheries and Oceans Canada".


<br/>**Ganter J. Mammal community composition and activity across the gradient of marsh to forest: implications for ghost forest formation.  MS thesis, University of North Carolina. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"...coasts have been increasingly subject to saltwater intrusion due to climate change and anthropogenic development, leading to the formation of “ghost forests” composed of dying forest vegetation and migrating marsh vegetation. To understand how and if mammals are responding to the formation of ghost forests, we deployed camera traps along the gradient of marsh, ghost forest, and intact coastal forest in the Albemarle-Pamlico Peninsula in North Carolina" ... "While most effect measurements were inconclusive, results showed that ghost forests support a mixture of upland and coastal species, and that rodent activity decreases from marsh to forest. Thus, ghost forests may facilitate new species interactions and support a unique community of mammals."

Used MD (version unspecified) to remove non-animal images (using a threshold of 0.05), species tagging was done in digiKam.


<br/>**Readyhough TS, Cepek JD, Byer NW, Moll RJ. A disrupted human shield: the COVID lockdown alters carnivore dynamics in favour of a dominant competitor. Proceedings of the Royal Society B: Biological Sciences. 2026 Jun 1;293(2072).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We used the COVID-19 lockdowns as a natural experiment to separate the effects of the (static) human footprint and (dynamic) human recreational activity increases during lockdowns to test hypotheses related to a 'dynamic human shield' in a competitive species dyad (subordinate red foxes Vulpes vulpes and dominant coyotes Canis latrans) across an urban ecosystem. Three years of data (representing pre-lockdown, lockdown and post-lockdown periods) from >200 sites across 18 urban parks revealed dynamic responses to humans, but not in ways predicted by theory; the lockdown favoured the dominant competitor, which increased in relative abundance over time. Conversely, the subordinate species dynamically avoided humans and coyotes. These results suggest lockdown disrupted the human shield effect by favouring the dominant species, underscoring how human activity shapes species interactions."

Collected data from 207 camera traps in the Cleveland area.  Used MD to filter non-animal images, reviewed images in Timelapse.  Version and threshold unspecified, but anecdotal knowledge suggests MDv5a.


<br/>**Thornton D, Morris D, King T, Perera-Romero L, Anderson A, Garcia-Anleu R, Fitkin S, Vynne C. Identification of camera trap images by artificial intelligence and human experts produces similar multi-species occupancy models. Journal of Applied Ecology. 2026 May;63(5):e70370.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Full disclosure: I'm a co-author on this paper.

Compared occupancy models built on (a) conventional manual annotations vs. (b) SpeciesNet output, for camera trap studies in Montana and Guatemala.

"We found that for most species of mammal, AI based models were remarkably similar to expert-based models, with some variability based on post-processing decisions. This agreement was robust, holding across multiple metrics of comparison (e.g. parameter estimates, precision, occupancy and detection rates), multiple study sites and at species and community levels. Similarity in model output occurred even in the presence of misclassification errors, suggesting our approach was resilient to some level of false negatives and positives. Substantial divergence in model output and subsequent inference, while rare, was most prevalent for rarely detected species."

The takeaway isn't "reviewing images isn't necessary any more", IMO it's more like "for occupancy modeling (which is less sensitive to errors than other analyses), for species where SpeciesNet works pretty well, we're inching toward automation".

Expert labeling used MDv5a; species classification used Windows Explorer to move images into species folders.

The AI pipeline uses MDv5a (with a threshold of 0.15) and SpeciesNet, with [sequence-level smoothing](https://megadetector.readthedocs.io/en/latest/postprocessing.html#megadetector.postprocessing.classification_postprocessing.smooth_classification_results_sequence_level), and a [taxonomic restriction list](https://megadetector.readthedocs.io/en/latest/postprocessing.html#megadetector.postprocessing.classification_postprocessing.restrict_to_taxa_list) (rather than the default SpeciesNet geofence).  The pipeline built for this paper became the standard process I use for all MD/SpeciesNet jobs; it's now summarized [here](http://lila.science/megadetector-pro-tips).

A subset of the images from this paper were [released on LILA](https://lila.science/datasets/wsu-lynx/).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/thornton-2026-graphical-abstract_1500.jpg" width="750">


<br/>**Fergus P, Stephens P, Hill RA, Oliver L, Appleby K, Beatham S, Walsh ND, Nixon S, Matthews N, Sutherland C, Hitchcock K. Democratising Camera Trap AI: An Open-Source Model for Detecting UK Mammals. arXiv, 2026.**

Train a YOLOv26x detector on ~48k labeled images from the UK, on 28 animal categories (18 mammals, 10 birds).  ONNX model weights are available [here](https://traptracker.co.uk/uk-mammals-model-card/).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/fergus-2026-uk-mammals_1356.jpg" width="750">


<br/>**Haucke T, Harrell L, Shen Y, Klein L, Rolnick D, Gillespie LE, Beery S. Seeing Above and Below the Canopy: Modeling and Interpreting Species Occupancy with Multimodal Habitat Representations. bioRxiv 2025.09.06.674602.**

![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Propose the development of occupany models using AI-derived covariates (from satellite imagery and camera traps) in addition to traditional hand-selected covariates.  They find that adding imagery-derived covariates improves predictive performance (compared to traditional covariates).

Also propose a method for producing human-interpretable descriptions of factors contributing to occupancy probability.

Train on 83 datasets from Wildlife Insights, evaluate on a held-out Snapshot USA test set, with a 10km buffer between train and test sets.

For camera trap images, they compare a bunch of feature extractors (DINOv2, BioCLIP, CLIP VIT-bigG, SpeciesNet, MegaDetector).  They find that DINOv2 performs best overall, but not by a huge margin.

For satellite images, they also compare a bunch of feature spaces (AlphaEarth, TESSERA, DINOv2, TaxaBind, Prithvi, Galileo, Satbird).  They find that AlphaEarth performs best overall, but not by a huge margin. 

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/haucke-2026-occupancy_1147.jpg" width="700">


<br/>**Rajmohan PP, Sharma R, Amir Z, Bruce T, Brook BW, Morris D, Luskin MS. AI and computer vision for wildlife identification in camera trap images: Fine-tuning SpeciesNet outperforms local models for species classification. Science of The Total Environment. 2026 Aug 1;1042:181926.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Full disclosure: I'm a co-author on this paper.

Compare (a) SpeciesNet out of the box (with the default Australia geofence), (b) a fine-tuned SpeciesNet, and (c) a local model trained from ImageNet-pretrained weights on an Australian dataset of ~2M images (restricted to 15 categories).  Find that the fine-tuned SpeciesNet outperforms the other options.

Fine-tuning code is [here](https://github.com/WildObs/SpeciesNet-FineTuning).  Fine-tuned model weights are [here](https://huggingface.co/WildObs/WildObs_QLD_WetTropics/tree/main).  Training images are available on the [WildObs](https://www.wildobs.org.au/) platform.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rajmohan-2026-finetuning_1400.jpg" width="700">


<br/>**Atzeni L, Janchivlamdan C, Choijin B, Khurelbaatar A, Tserendorj U, Ganbold D, Krofel M, Augugliaro C. At the edge of persistence: Climate change threatens habitat and connectivity of the Gobi bear in the Mongolian desert. Preprint, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Deployed cameras at 216 sites between 2008 and 2025 to monitor Gobi bears in Mongolia, then assessed current habitat suitability and projected suitability under multiple climate scenarios for 2050 and 2070.  "Our findings indicate that the Gobi bear's narrow ecological niche and reliance on stable precipitation regimes may limit its resilience to climate change, highlighting the need for proactive, transboundary conservation planning across Asian drylands."

Used MDv5 via AddaxAI to remove blanks; reviewed animal/human/vehicle images manually.


<br/>**Boekschoten R. Context Dependent Effects of Large Carnivores on Mesocarnivores: Pumas and Foxes in Patagonia. Doctoral dissertation, University of Wisconsin. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"...we quantified the spatial and temporal response of South American foxes to puma presence and provisioning of guanaco carrion in Monte León National Park and Parque Patagonia, Argentina." ... "In Monte León, where pumas were concentrated, predictable, and risk and reward were correlated, foxes showed strong spatial avoidance of pumas and their hunting areas. In Parque Patagonia, where pumas were dispersed, unpredictable, and risk and reward were largely uncorrelated, foxes showed only weak temporal avoidance and of pumas and hunting areas. "

Used GPS collar data for pumas, and camera for detection covariates in occupancy models for foxes.

Deployed two grids of sixty cameras for ~1 year.  Used AddaxAI to eliminate blanks (MDv5 implied by timing), used Timelapse to review images.


<br/>**Stokes B. Influence of Coterie on Utah Prairie Dog Translocation Success. Master's thesis, Utah State University. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"I monitored 161 radio-collared Utah prairie dogs across five translocation areas and one resident control colony. Survival was highest in the resident control colony (50.0%), intermediate at coterie translocation sites (18.2%), and lowest at non-coterie sites (6.9%). Survival was significantly lower for translocated individuals; however, translocating intact coteries increased survival relative to fragmented translocations. Consistent site-level effects across top-performing models indicate that local habitat conditions play a critical role in translocation success. These results suggest that maintaining social structure during translocation may improve survival outcomes and should be considered in future Utah prairie dog recovery and management efforts."

Used collars for monitoring prairie dogs, but used camera traps to monitor predator activity (three cameras per site, times five areas, times two sites per area == 30 cameras, if I'm reading everything correctly).  Used MegaDetector to remove blanks, reviewed images in Timelapse.  "Predator visitation varied substantially among sites and years; however, it was not identified as statistically significant in the best-supported survival model."


<br/>**Dimitriou A. Investigating the effect of outdoor recreation on wildlife diversity and behaviour in British Columbia Parks. Doctoral dissertation, University of British Columbia. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"I used camera traps in three BC Parks to investigate how recreation affects wildlife behaviour and diversity, leveraging trail closures as quasi-experimental controls."

* "I found weak evidence that, when recreation was higher, detections declined for black bear, mule deer, and marten, while detections of bobcat and hoary marmot shifted closer to trails."
* "Rather than avoiding hikers at the weekly scale or directly, both [bear species] used daily temporal partitioning to minimize encounters with hikers."

Deployed 39 cameras across two sites, for two years (Aug 2020 - Sep 2022).  Used MD to remove blanks, and to blur humans.


<br/>**Greco I, Salvatori M, Bruzzone C, Serra G, Galipò G, Travaglini D, Rovero F. Weekend overload: Day-to-day fluctuations of outdoor recreation affect wild mammals' space-use in a popular forest reserve near Florence, Italy. Anim Conserv. 2026 May 11.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

" We deployed 52 camera-traps systematically within an EU Natura 2000 area located within the metropolitan area of Florence, central Italy, September–November 2022. We estimated that human visitation significantly peaked during weekends and holidays, while mammals' site-use was generally lower. Eight out of 10 mammal species seemed to spatially modulate their use of space to the fluctuations of human presence, both in relation to the rate of human passage and the proximity to roads. Conversely, we found no evidence of significant differences in temporal activity between mammals and humans during working days and weekends, as the temporal overlaps were generally low during both day types. Thus, spatial modulation of site use seems the most used short-term strategy to cope with bouts of high human visitation, with the temporal avoidance that may enable the longer-term tolerance of humans without preventing the use of preferred habitats."

Used MD through wild.ai (i.e., [wildai.it](https://wildai.it), not [wild.ai](https://wild.ai/), which appears to be an online fitness platform), to remove non-animal images.


<br/>**Heppell J. Openings and Obstacles: LiDAR-Derived Visibility and Seasonal Conditions Shape Multispecies Use and Movement on Decommissioned Roads. Doctoral dissertation, University of Guelph. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Using 129 camera traps and airborne LiDAR [in Northeastern Ontario], I modelled weekly presence, detection intensity, and movement speed of wolves, moose, lynx, and bears along decommissioned roads. Reduced near-ground visibility within the road corridor corresponded with lower wolf and lynx use and slower movement, while edge structure and vegetation composition better explained moose and bear responses. Increasing snow also reduced
presence for wolves, lynx, and moose, lowered lynx and moose detection intensity, and slowed wolf and moose movement. Decommissioned roads vary widely in natural recovery, and LiDAR-derived visibility metrics provide a measurable basis to prioritize restoration and evaluate whether treatments shift segments from functionally open to closed."

Used MD to eliminate blanks with a 75% confidence threshold, reviewed images in Timelapse.  Referred to this threshold as "a conservative 75% threshold to minimize false negatives".  That would be a slightly conservative threshold for MDv4, so possibly this was MDv4, although the timing makes this unlikely, since the cameras were deployed through 2024.  So it's more likely that this threshold was a quite high for this application.


<br/>**Marpegan L, Haedo KC, Pozzi C. Improving manual tagging of camera trap videos for wildlife studies: a visual assistance tool applied to the endangered huillin Lontra provocax. Wildlife Biology. 2026 Mar:e01539.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"In this work an easy to use, customizable semi-automated video processing and tagging software is presented alongside camera trap data analysis from sites used by an endangered otter species Lontra provocax."

The tool they present is caleld "CAICaT" (Código de Análisis de Imágenes de Cámaras Trampa), I can't find a link.  Supports frame-to-frame movement masking "to reduce visual search time", and species/count/behavior tagging.  

"We observed a significant difference in the time required for file processing, with the semi-automatic method being approximately four times faster than manual processing (Fig. 4, 3111 ± 269 versus 768 ± 83 s) while no significant differences in the number of errors were found."


<br/>**Kukofka P, Fruth B, Broska AM, Cleva R, Mussa A, Balduccio N, Bessone M. Spoilt for choice: An evaluation of machine learning for wildlife classification in tropical forest settings. Authorea preprint, 2026.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

"We evaluated machine learning algorithms for species classification, using 5,886 videos and 1,369 images from 55 camera traps deployed in the rainforest near Salonga National Park, Democratic Republic of the Congo, between September 2023 and March 2024."

Evaluated on 5,886 videos (extracted to 1fps) and 1,369 images.  They compared four models:

* The African species (time_distributed) model from Zamba (via Zamba Cloud)
* The African forest (slowfast) model from Zamba (via Zamba Cloud)
* The Central African forests (Gabon) model from MbazaAI 
* SpeciesNet model via Wildlife Insights
 
"Overall classification accuracy was 66% for Zamba African species, 60% for Zamba African forest, 59% for MbazaAI and 38% for Wildlife Insights. After aggregating species into broader groups, Zamba African species reached an accuracy of 69%, Zamba African forest 64%, MbazaAI Central African forests 66%, and Wildlife Insights 58%."

"On the contrary, blank image detection was lowest for MbazaAI (50%) and highest for Wildlife Insights (93%) and Zamba African species (91%), with Zamba African forest at (70%)."

Note to self: most of the SpeciesNet errors are "animal" labels, so not exactly errors.  No species mapping was applied to any of the outputs, so out-of-range predictions of visually similar species were treated as errors.

 
<br/>**Wohlfahrt S, Leitner H. From wildlife management to biodiversity assessment: Using camera trap by-catch data to infer species richness. Carinthia II-Part 3. 2026 Jun 30;3(1):24-40.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"In this study, we examine whether management-oriented camera trap surveys [with a small set of focal species] can be used to infer broader biodiversity pattern. ... Overall, our results suggest that camera trap surveys targeting specific species can provide valuable additional information on biodiversity, and that by-catch data should be systematically integrated into wildlife monitoring programs."

Placed 120 cameras in Austria.  Used MD and Timelapse to remove blanks, then used Camelot for one site and Agouti for the others for species classification.


<br/>**Sirén APK, Moheb Z, Carlson E, Beiner A, Pfeister M, Doherty I, et al. Life-history stages and behavior influence demographic classification of moose captured on remote cameras. Wildlife Biology. 2026 Jul 9;2026(4):e01676.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We used data from 84 cameras from a 3-year period (2021–2024) in northern Maine, USA, to evaluate how temporal, environmental, site-level, and endogenous factors influence observers' ability to classify age and sex classes of moose. Using Bayesian categorical regression models, we found that temporal variability, position and proximity of moose from cameras, and the behavior of moose influenced our ability to identify age and sex classes."

Specific findings:

* "More uncertainty of the sex of adult moose occurred later in the year. This finding is logical as males lose their antlers in the winter and early spring and certain scenarios (e.g. when moose are far away from cameras) make it challenging to see antler pedicles and rump patches to differentiate between males and females, respectively."
* "We also found that it was difficult to classify juvenile female and male moose earlier in the birth-pulse calendar, but this became easier later in the fall and in the winter. Indeed, the absence or presence of antlers on juvenile females and males, respectively, becomes more obvious later in the fall and winter, which coincides with the development of small velvety antler knobs on male."
* "Moose age and sex classes were easier to classify when animals were at intermediate distances from cameras. Although we do not know the exact distance, this typically occurred when moose were 3–7 m from the cameras. .. To the contrary, it was more difficult to classify age and sex classes when moose were either far away or very close to the cameras."
* "Our use of MD bounding boxes (Beery et al. 2019) for quantifying site-level and endogenous metrics provided new insight on how animal behavior influenced the ability of observers to classify moose age and sex categories."

Used MD within WildTrax to compute approximate distance from the camera and centrality (i.e., how close the animal was to the center of the image).  Also used MD boxes to compute approximate frame-to-frame movement speed.


<br/>**Castillo-Sandoval GA, Infante-Varela J, Soto-Gamboa MR, Silva-Rodríguez EA. High occupancy of non-native carnivores in riparian ecosystems along an urban gradient in Chile. Urban Ecosystems. 2026 Aug;29(4):178.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We deployed camera traps at 52 sites located along the rivers of Valdivia, Chile, and adjacent rural zones. We then used single-species, single-season occupancy models to evaluate the responses of native, invasive, and domestic carnivores to urbanization." ... "Occupancy models revealed contrasting responses among species: the kodkod ... showed lower occupancy in urban areas than in rural areas, but these patterns were mostly explained by decreasing riparian forest cover, whereas the dogs and cats were positively associated with different urbanization metrics. The occupancy of the invasive American mink was unrelated to urbanization and was instead influenced by riverbank position."

Used MDv4 to separate images into animal/person/vehicle/empty (removing blanks is implied), reviewed images in Timelapse.


<br/>**Lindström T, Perez RA, Barabás G, Frauendorf M, Widemo F, Hofmeester T. Method for estimating the wild boar population in Sweden: partial report on a government assignment to develop an action plan for effective wild boar management. 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare two independent methods for estimating the wild boar population in Sweden: (1) a Bayesian state-space model based on hunting statistics, vehicle collision reports, and board observations from the Swedish Bird Survey, and (2) density estimates for specific areas using camera traps and hunting reports.

The camera trap study deployed cameras for two months in 2025, in five study areas.  Each study area included a 30-camera grid plus cameras placed by hunters at areas known to have high boar density (around the same number of cameras per area as the grid).  Processed images with TRAPPER or [Viltbild](viltbild.se), depending on the data owner, using MegaDetector to remove blanks, and DeepFaune for species classification (all non-blank images were manually reviewed).


<br/>**Bevan PA, Pantazis O, Pringle HA, Ferreira GB, Ingram DJ, Madsen EK, Thomas L, Thanet DR, Silwal T, Rayamajhi S, Brostow GJ. Deep learning‐based ecological analysis of camera trap images is impacted by training data quality and quantity. Remote Sensing in Ecology and Conservation. 2026 Jan 11.**

Evaluate the impact of training dataset size on downstream ecological metrics derived from species classification models.  Look at 176 cameras from Kenya and 148 camera traps from Nepal.  Trained separate models for each of the two ecosystems, with O(50k) images for each ecosystem.  Looked at the automatic computation of activity patterns, occupancy, and species richness.  Varied architecture, synthetic label noise, and training set size.  Classify within manually-annotated boxes.  

Find that:

* Ecological metrics are pretty robust to architecture changes and label noise.
* ML accuracy metrics correlate well with species richness accuracy, less so with occupancy accuracy.


<br>/**Appel CL, Lesmeister DB, Chibwana A, Davis RJ, Kamoto S, Kerkering J, Ngosi M, Robertson D, Yackulic CB, Levi T. Spatial ecology and recovery patterns of a translocated mammal community in southern Africa. Biological Conservation. 2026 Dec 1;324:112154.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)

Evaluate spatial ecology and post-translocation recovery of nine herbivore species in Nkhotakota Wildlife Reserve in Malawi, by building occupancy models using camera trap data.  The species that had been translocated into the reserve were waterbuck, elephant, sable, warthog, buffalo, impala, greater kudu, eland, and zebra.  Translocations took place between 2016 and 2022.

Deployed cameras starting in 2018; collected 6.8M images from 200 cameras.  Images collected before 2020.09 were manually labeled in digiKam or Njobvu-AI.  Images after 2020.09 were labeled in Njobvu-AI, accelerated with  Njobvu-AI's custom YOLOv4 model.

Findings: "...[we found] uneven recovery ... Buffalo and elephant showed the strongest evidence of establishment with expansion and these species recolonized much of the reserve ... Eland, kudu, zebra, and impala showed positive trends in both north and south, but with weaker or more uneven support, indicating possible establishment and early expansion. Trends for sable were most consistent with establishment without expansion, while warthog and waterbuck showed negative trends in both regions, although support for waterbuck declines was weak. We observed no clear relationship between initial release numbers and recovery outcomes by species."


<br/>**Burgstahler K, Shipley L, Stift A, Woodley S, Thornton D. Effects of wildfire on the distribution of mammals and birds in a working shrub-steppe landscape. Ecosphere. 2026 Sep;17(9):e70759.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

* "...we examined how fire and vegetation characteristics of sagebrush patches influence the distribution of sagebrush-dependent mammals and birds across the Columbia Basin."
* "...we surveyed 155 burned and unburned sagebrush sites using a combination of camera traps, avian point count surveys."
* "We failed to detect some of the most threatened sagebrush-dependent species during our surveys, suggesting widespread population loss and limited ranges of this subset of species that are not necessarily due to fire alone."
* "For the remaining species, ... we found sagebrush-obligate passerines and several other species at higher abundances in unburned sites. Within burned patches, fire age, annual grass cover, and forb cover were associated with site use and abundance, and responses to fire and vegetative characteristics varied among taxa and their degree of specialization."
* "Annual grass cover had a largely negative effect on this community, suggesting that invasive Bromus tectorum not only affects the fire regime but also does not support sagebrush-steppe wildlife. In general, shrub-dependent species responded positively to increasing vegetative structure and cover."

Surveyed 93 burned and 63 unburned sites.  Used MD (version unspecified, but I'm 99.9999% sure it was MDv5a from external context) to eliminate blank/human images.


<br/>**Alting BF, Pitcher BJ, Campbell-Ward ML, Jordan NR. Observations of Inter-Pack Conflict and Pack Instability in Contiguous Dingo Packs. Ecology and Evolution. 2026 Sep;16(9):e74376.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Using a combination of direct sightings, camera trap data, and GPS collar data, we report on dingo behaviour in two neighbouring packs in Myall Lakes National Park, Australia, following the death of two males from one pack due to inter-pack conflict and (three weeks later) the death of the dominant male (one of the original aggressors) from an adjacent pack. [...] A period of social instability followed, with members of each pack detected beyond their original home ranges and forming new breeding pairs. Following the annual breeding season, and a period of approximately six weeks after the end of the conflict, territories had stabilised and approximated pre-conflict territories."

Used data from 22 cameras that were deployed as part of a population survey, and an additional set of cameras deployed at known scent marking sites that collected video to facilitate individual ID.

Used MDv5 to eliminate non-animal images.


<br/>**Haas CA, Luymes NW, Hohnen R, Stewart FE. Forest and fire drive moose (deníe) detections near their northern range limit. Wildlife Biology. 2026 Oct:e01751.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"To quantify the drivers of moose detections near [their] northern range limit we used camera trap data across Thaıdene Nëné Indigenous Protected Area, Canada."  Found that predator behavior was not a significant driver of moose observations; the presence of forest areas was a significant driver.

Deployed 307 cameras across 60 sites.  Used MD (version unspecified) at a confidence of 0.15 to eliminate blanks.


<br/>**Mason DS, Sullivan S, Meyer RT, Richardson K. To salvage or save: Monitoring Seed Rain at Snags and Canopy Gaps. Available at SSRN 7477857.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Assessed whether dead trees (snags) impact seed dispersal in landscapes impacted by drought and tree mortality, particularly whether snags attract seed-dispersing animals.  Found that "snags received nearly five times more seeds and nearly three times more species than canopy gaps".

Deployed cameras at five seed traps in each of four sites, collecting images and video.  Used MDv1000-redwood in AddaxAI to remove non-animal images/videos.  Reviewed images in Timelapse.


<br/>**Eacker DR, Merizon R. Abundance and Sex Composition of Moose on the lower Kenai Peninsula, Alaska. White paper, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

"We deployed a network of motion-triggered game cameras between August 2024 and April 2026 ... to estimate moose abundance, sex ratios, calf recruitment, and ecological drivers of space use".

Found that "given that local harvest is already strictly capped under permit hunt TM549 (3 bulls), the observed low density and poor recruitment appear driven by localized top-down predation and environmental constraints rather than hunter harvest."

Deployed 27 cameras.  Used AddaxAI to run MegaDetector and SpeciesNet, reviewed images in Timelapse.


<br/>**Magro J, Cremona T, Banks S, Murphy B, Nicholl E, Dixon K. Status of a threatened rodent population in monsoonal northern Australia.  Wildlife Research, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Deployed 70 baited cameras to monitor brush-tailed rabbit-rats on the Cobourg Peninsula, which contains what is "likely to be the last rabbit-rat population on the Northern Territory mainland".  Found "a naïve occupancy of 93%, which is currently the highest reported for any population monitored using remote cameras. However, rabbit-rat relative abundance was patchy across the peninsula, influenced by woody plant species composition and increased with time since fire".

Cameras were placed 45 cm above ground, facing a bait canister that was 90 cm away.

Ran MegaDetector through AddaxAI (then EcoAssist), reviewed images in Timelapse.


<br/>**Sedlmayr I, Baxter J, Garbett R, Letlojane I, Mwale M, Weckworth B, Schenekar T. Species ecology, behavior, and substrate type shape eDNA detection of mammals at savanna waterholes. bioRxiv. 2026:2026-10.**

"We combined camera trapping with eDNA metabarcoding to investigate drivers of mammal eDNA detection at savanna waterholes in South Africa."

"Camera trapping detected 30 mammal species, whereas eDNA metabarcoding detected 40 species, with 25 species being shared between methods. Body size increased detection probabilities using camera traps but not using eDNA metabarcoding. eDNA detection was strongly influenced by trophic level, with herbivores exhibiting significantly higher eDNA detection rates than omnivores and carnivores. eDNA detection probability further increased with behavioral water interaction intensity, social group size, visitation frequency, and the number of observed individuals, and declined with time elapsed since the last visit of the respective species."

Monitored three waterholes, with three or four cameras at each waterhole.  Collected ~1.1M images.  Used MD (version unspecified) with a threshold of 0.04 to remove blanks, which removed 64% of images.  Reviewed images in Timelapse.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/edn370408-fig-0003-m-500.jpg" width="500">


<br/>**DePasquale AN, Batchelor T, Cejalvo Insausti B, Strickland J, Sanchez NV, Mennill DJ, Nevo O, Melin AD. Metrics matter: Modelling plant-frugivore networks in a tropical dry forest ecosystem. bioRxiv. 2026:2026-09.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

"We deployed camera traps in the ... the Costa Rican tropical dry forest ... [to] (1) Quantify plant-frugivore network structure in the tropical dry forest via network, group, and species-level metrics; and (2) Compare metrics between visitation and intake networks."  Found that "the likelihood of consuming fruit on camera differs across species, which may have downstream consequences on other emerging metric estimations. Researchers seeking to build quantitative plant-frugivore networks should therefore consider visitation and intake variables in concert when relying on camera trap data."

Deployed arboreal camera traps at 66 trees, collected 10s videos.

Collected ~140k videos, of which 97% were false triggers.  Used MegaDetector (version not specified) to eliminate blanks (which reduced the dataset to 3,721 videos), reviewed images in Timelapse.  Used a confidence of 0.2 for some cameras, 0.5 for others.


<br/>**Iberl K, Kirschner P, Koc A, Hasakova T, Wellstein C, Stenc J. Piloting floral-visitor assemblages: Camera-based monitoring in the cliff-dwelling Eastern Alpine endemic Physoplexis comosa (Campanulaceae). bioRxiv. 2026 Oct 2:2026-10.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Monitored floral visitors (insects) on a steep cliff face with a Raspberry-Pi-based video camera.  Used MDv5a in AddaxAI to eliminate blanks at a 0.15 confidence threshold.  If I'm reading this correctly, they used MD to detect insects.  It's awesome that this worked, but, NB: I don't recommend this, if this worked, they basically got lucky.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/iberl-2026-500.png" width="500">


<br/>**Lieurance W, Hoopes K, Stringham TK, Stoner D, Scasta JD, Beck JL, Schoenecker KA, Thacker E, Hernandez A. Quantifying Free-Roaming Horse Body Condition: A Methodological Investigation Using Game Cameras and Observer Bias Corrections. Rangeland Ecology & Management. 2026 Nov 1;109:180-93.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This study assesses whether "an automated, remote camera trap system can be used to estimate free-roaming equid body condition".  Find that this method is effective, but using students as scorers requires calibration of scores against an expert reference set.

Collected ~3.7M images from 65 camera traps in CA, NV, UT, and WY.

Used MDv4 to eliminate blanks, reviewed images in Timelapse.

<br/>**Piper C, Eby L, Hossack B, Webster M, Ritter T, Hussy N, Kluge N. Annual Report Investigating how dynamic water availability impacts habitat use and dam persistence of prairie beavers. Project report, 2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This is a preliminary report on an in-progress project.  Deployed 130 cameras along streams with and without beaver dams in Montana, to assess (1) how water availability changes influence beaver habitat use and (2) how water availability and presence of beaver dams influence habitat use by wildlife.

The are using MD (version not specified) with a threshold of 0.05 to eliminate blanks, reviewed images in CPW Photo Warehouse.


<br/>**Freeman AC, Warner JW, Smith JL, Tomeček JM. Quantifying American Alligator (Alligator mississippiensis) Nest Depredation by Wild Pigs (Sus scrofa). Animals. 2026 Oct 29;16(21):3408.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This study "investigated the factors that influenced wild pigs ... to predate on 28 American alligator nests".  Found that "nests that were closer to roads were more likely to be predated by wild pigs whereas nests closer to buildings were not."

Deployed cameras at 28 alligator nests.  Used MDv4 in Camelot.  It sounds like they reviewed all images manually, but used MD as an extra check for things they missed: We employed MegaDetector as an additional verification tool to minimize the risk of oversight in animal detections".


<br/>**Cherchia L, Rice WL, Zeller K, Griffin K.  Finding Pixels in a Haystack: Monitoring Tourists and Brown Bears in a Trailless Wilderness Area Using Time-Lapse Photography.  13th International Conference on Monitoring and Management of Visitors in Recreational and Protected Areas (MMV).  2026.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We evaluate the performance of the machine learning model MegaDetector on large-viewshed time-lapse image data collected within coastal wilderness areas in Katmai National Park and Preserve, Alaska, USA. Additionally, we perform statistical modeling on brown bear (Ursus arctos gyas) and visitor numbers, to investigate the impact of human presence on bear behavior at foraging sites."

Deployed three cameras, ran MD and reviewed images in Timelapse, assessing precision/recall at a confidence threshold of 50%.  MD version is not specified.  Find that "this object detection model is currently incapable of consistently and accurately detecting a variety of objects in the large camera viewsheds characteristic of Katmai's coastal wilderness areas", i.e. they had low recall at a confidence threshold of 50%.

Breaking the fourth wall: assuming that was MDv5, that's a very very very high confidence threshold!


<br/>**Speiser J, Choki K, Lonsinger RC, Cheek C, Cheeseman A. Camera traps using time-lapse triggers improve detections of a semi-aquatic mammal. Wildlife Research. 2026 Oct 19:WR26005.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We sought to address the utility of camera traps with programed time-lapse intervals in conjunction with AI to enhance the detection of North American river otters".  Found that "incorporating time-lapse triggers increased river otter detections and reduced detection bias associated with PIR limitations, though it substantially increased image volume, which was effectively mitigated using AI-assisted screening".

Deployed ~70 cameras in South Dakota, on the shore, facing floating wooden platforms in streams.  There was also a camera above each platform, but that's not what was used in this paper.  Used MDv5 with a confidence threshold of 0.2, reviewed images in Timelapse.  Found a 33% false negative rate and an 8% false positive rate.  FN rate was higher (60%) when otters are in the water.

Breaking the fourth wall:

* I would have used a confidence threshold more like 0.05 or 0.1 here; I don't love FP positive rates as low as 8%.
* That said, MD is indeed a catastrophe on this type of image, I'm surprised it worked as well as it did.  See [images from this very study](https://github.com/agentmorris/MegaDetector/blob/main/megadetector-challenges.md#unusual-camera-angles) on the "MegaDetector challenges" page.  Send me your camera trap images of semi-aquatic mammals!


<br/>**Tabak M. Which camera-trap images to review? Estimating occupancy from a small part of a survey. EcoEvoArxiv, 2026.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Compare different methods for choosing images to review based on SpeciesNet results, and assesses how those methods impact presence analysis.

Used MD and SpeciesNet v4.0.  All review was simulated, since the data was pre-labeled (data came from LILA).  Used Caltech Camera Traps, WSU Lynx, Snapshot Safari ANPR, and Nkhotakota Camera Traps.  Resized images to 1024px.

Compared five ways of choosing images to review, and varied the fraction of images reviewed from 2% to 50%:

* Random
* Random, excluding blanks (at a 0.5 threshold)
* One capture event from each camera, round robin
* "Close calls": Initially random, then based on uncertainty from a model that gets fine-tuned after each iteration
* "Confirm": confident suggestions of new observations at a site, falling back to "close calls"

"Where SpeciesNet knew the fauna, its suggestions alone gave occupancy close to the full review’s on average: the MAE was 0.06 on CCT, 0.09 on WSU Lynx, and 0.12 at APNR (median absolute error 0.03 on each; Fig. 2, dotted lines). On Nkhotakota, the MAE was 0.24 (median 0.11), largely because SpeciesNet named several of the reserve’s species as related species from elsewhere."

Results favored the "confirm" strategy: "Reviewing only the camera-trap images that an occupancy model needs gave estimates close to a full review’s for a small part of its effort."

Lands on the following recommendation:

> Before reviewing, choose the sites and the occasion length ... Then review in two steps:
> 
> (1) Spread: review two capture events with animals from each camera in turn, and train a model of the project’s species on them.
> (2) Confirm: in rounds (here about 2% of the images each), review the capture event with the most confident suggestion of each species-site-week not yet confirmed; retrain after each round.
> 
> Stop when a round confirms fewer than one new species-site-week for every five capture events reviewed, and estimate occupancy from the reviews.


<br/>**Cunha F, Colonna JG, Santos EM. PuTR-CouT: Counting-by-Tracking in Camera-Trap Image Sequences. arXiv preprint arXiv:2609.05038. 2026 Sep 4.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose a tracking-based mechanism for counting individuals in camera trap sequences (i.e., group size estimation), subject to the constraint that we don't have a giant pile of sequences where individual tracks are labeled.  Use MDv1000-redwood (threshold 0.4) to get boxes, then train a novel model to associate boxes across frames.  They initialize that model with pseudo-labels generated based on sequences that only have one animal per frame (so it's *almost* always the same animal in each frame), then they simulate multi-animal tracks by imagining that those single-animal tracks were present on the same image.  Used MegaDescriptor to translate boxes into embeddings, and use those embeddings as tokens into the transformer model that does the association and tracking.  Train a custom Swin-B classifier to assign tracks to species.

Achieve SOTA results on iWildCam 2021.

Code is [here](https://github.com/alcunha/iwildcam2021ufam).

Also see a related preprint: "Cunha F, Colonna JG, Santos EM. Counting Animals in Camera-Traps Image Sequences without Count Labels: Winning Solution to the iWildCam 2021 Challenge. arXiv preprint arXiv:2609.03233. 2026 Sep 3."

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/putr-cout-300.png" width="300">


<br/>**Anschau M, Denman S, Hocking G, Hamilton G. Confidence Thresholds: Towards an Automated Workflow for Unmarked Wildlife Population Modelling With Camera Trap Data. Ecology and Evolution. 2026 Sep;16(9):e74227.**

Train a custom classifier for Australian wildlife, compare automated classification results to human annotations wrt abundance estimates.

Used 216k images from Tasmania.  Annotated ~3k images in LabelImg, and trained lots of YOLO models, then trained an ensemble of all of those YOLO models.  Found that with a suitably high confidence threshold, abundance estimates for macropods from the detector labels were similar to those based on human annotations.

<br/>**Magaldi H, Dubus G, Katumba R, Rugonge H, Kasekendi I, Allassonnière-Tang M, Krief S. Bridging Local Ecological Knowledge and Remote Sensing for Wildlife Assessment and Conservation: Insights from Sebitoli, Kibale National Park, Uganda. Environments. 2026; 13(9): 496.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Demonstrate complementarity across camera traps, PAM, and local ecological knowledge for presence surveys: "No single method captured the full community: CT and PAR combined detected 61% of taxa within their joint taxonomic scope, against 50% for the best single sensor, while LEK alone returned a non-zero score for all 54 species, including every reptile and most taxa currently outside classifier coverage."

Deployed 20 camera traps, analyzed them with MDv5 and DeepForestVision (DFV).  IIUC, the analysis is based directly on DFV output, without human review.


<br/>**Meliane MK, Guthrie JM, Ellington EH. Are we there yet? Reliable occupancy modeling from AI-labeled trail camera data. Conservation Science and Practice. 2026:e70367.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Evaluate the suitability of SpeciesNet predictions to directly drive occupancy models for wtd, wild pig, bobcat, and coyote in FL.  Conclude that false positives have a significant impact on occupancy models, and proposed "false-positive-informed occupancy models".

Deployed 48 cameras, processed images through SpeciesNet 4.0 via AddaxAI.  Got SpeciesNet F1 scores of 0.98, 0.95, 0.90, and 0.95 for wtd, wild pig, coyote, and bobcat, respectively.

Find that FPs are correlated with environmental variables, and propose compensating for those variables when building occupancy models.

#### <i>Papers from 2025</i>

<br/>**Mason RT, Rendall AR, Sinclair RD, Pestell AJ, Ritchie EG. What's on the menu? Examining native apex- and invasive meso-predator diets to understand impacts on ecosystems. Ecological Solutions and Evidence. 2025 Apr;6(2):e70032.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assessed the impacts of dingo, fox, and domestic cat predation on native and invasive prey in a semi-arid ecosystem in Southeast Australia.  Found that "dingoes  ... primarily consume large overabundant herbivores, while mesopredators, invasive foxes and cats, place disproportionate predatory pressure on smaller prey".  Collected scat along 451 transects in 2022/2023, placed camera traps at 160 of them.

Used MDv4 in Timelapse to remove blanks; species identification was manual.


<br/>**Boyce PM, McLoughlin PD. Habitat selection and occupancy of feral horses in comparison to cattle and elk in the Rocky Mountain Foothills of Canada. Frontiers in Conservation Science. 2025 May 23;6:1585546.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Use 120 cameras in Alberta to monitor occupancy of horses, domestic cattle, and elk.  Found that "trail-camera occupancy analyses ... pointed to the presence of cattle as a potential modulator of horse habitat use" and that "elk summer occupancy increased with decreasing distance to conifer forest and increasing native rangeland".

Had about 1/3rd of their images processed manually by students, the rest were initially processed by MD (version unspecified); all non-empty images from either batch were reviewed (for the manual first pass) or classified (for the MD first pass) by the authors.


<br/>**Gurney SM, Christensen SA, Nichols MJ, Stewart CM, Williams DM, Mayhew SL, Gilbert NA, Etter DR.  Harvest restrictions fail to influence population abundance.  Ecosphere, August 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Use camera traps to assess the impact of limiting hunting via antler point restrictions (prohibiting the hunting of antlers with less than four points on one antler) in Michigan.  The goal of this restriction was to increase the population of legal-antlered deer (older males) while reducing the population overall.  Found that the restriction did not influence overall population; population increased in all categories.  It's unknown whether that's because enforcement was incomplete or because the strategy is ineffective.

Placed 144 cameras for two months each year for four years (2019-2022).  Used MDv3 to remove blanks (removed 44% of their images).


<br/>**Miller S, Kirkland M, Hart KM, McCleery RA. Object detection-assisted workflow facilitates cryptic snake monitoring. Remote Sensing in Ecology and Conservation. 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate MDv5 on a snake dataset from Florida, where MD doesn't typically do very well.  They used a confidence threshold of 0.05 (appropriate, given how difficult snakes are for MDv5).  Had data from 42 time-triggered cameras, yielding 1.5M pictures over four weeks.  Reviewed images in Timelapse.  Found that manual review found 378 snakes (i.e., sequences with snakes) across 2747 total images; AI-accelerated review found 217 snakes in 487 total images.  Interesting the detected snakes didn't overlap as much as one might expect; the total number of snake detections summed across the methods was 447, i.e. AI-accelerated review was worse overall, but notice (447-378) snakes that manual review missed.  Hybrid review was 1672% (!) faster than manual processing (excluding compute time).

Overall this paper is optimistic about the role of AI-accelerated review, even for cases as difficult as this (this is close to a worse-case scenario for MDv5: relatively rare images of relatively small things that were not in represented well in training).


<br/>**McCormack L, Hamilton G. Evaluating a popular open-source detection model for processing complex camera trap imagery. Available at SSRN 5510369.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate MDv5a on 6500 camera trap images from Queensland and Tasmania.  Used confidence thresholds of 0.5 (!!!) and 0.9 (!!!!!), yielding 95-99% precision but recall values of 0.68 and 0.3, respectively.  The discussion highlights poor recall on small animals in particular.

Breaking the fourth wall a little: the low recall is expected here, since those are *very* high confidence thresholds, higher than would ever be recommended for a production workload.  In fact those are  2.5x and 4.5x the recommended threshold, respectively.  It's possible those were taken from previous MDv4 workloads, otherwise I don't know of any sources of guidance that would have led to those thresholds.  I hope the data is made available or P/R curves are published; it would be interesting to see what performance looks like closer to typical confidence threshold ranges.


<br/>**Mirka B, Lippitt CD, Harris GM, Converse R, Gurule M, Sesnie SE, Bulter MJ, Stewart DR, Rossman Z. A photogrammetric approach to the estimation of distance to animals in camera trap images. Ecological Informatics. 2025 Mar 26:103120.**

Present and evaluate a pipeline for wildlife depth estimation with a single camera and a calibration step.

Deployed three camera traps in New Mexico, and placed 10 poles as distance markers/GCPs from 4m to 35m away from each camera.  Took a radial pattern of pictures on an iPhone by walking a 20m-radius circle around the camera (not standing at the camera and spinning around, but walking a circle and taking pictures <i>towards</i> the camera).  This was O(150) pictures per site.  Used Metashape to compute a 3D scene model from images and GCPs.

Collect ~1500 images of wildlife, and manually put boxes on them (in Zooniverse), then used those boxes - along with the precomputed scene map - to estimate animal depth, using the minimum distance to the bottom of each box.  

Data (including images and code) is [here](https://datadryad.org/share/Ud_-_rbaTfuki8oOXk6qLmDSuEWD0s-cNRp_eIgneN4).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/mirka-2025-800.jpg" width="500">


<br/>**Labadie M, Morand S, Bourgarel M, Niama FR, Nguilili GF, Caron A, De Nys H. Habitat sharing and interspecies interactions in caves used by bats in the Republic of Congo. PeerJ. 2025 Jan 9;13:e18145.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Used camera traps to study two caves in the Republic of Congo known to be rich bat habitats.  Used MegaDetector + Timelapse for image review; indicated that "MegaDetector falsely detected the presence of animals and humans in only 2.3% of all photos".  Reviewed all non-blanks manually for species identification and human behavior categorization.  Used video for behavioral tagging of both humans and animals.  Main findings include "greater species diversity and richness outside caves compared to inside", "during wet seasons, bats tend to be more numerous", frequent detection of rodents, and extensive use of the one of the caves by humans, for prayer activity and bat/guano harvesting.

They did not do a systematic recall analysis; and they highlight that "data processing with [MegaDetector] may also have had an impact on the detection of bats and insects, as it is not yet perfectly calibrated for this type of taxon".


<br/>**Pestell AJ, Rendall AR, Sinclair RD, Ritchie EG, Nguyen DT, Corva DM, Eichholtzer AC, Kouzani AZ, Driscoll DA. Smart camera traps and computer vision improve detections of small fauna. Ecosphere. 2025 Mar;16(3):e70220.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Compare AI performance of a smart camera ("DeakinCams") to traditional cameras with MegaDetector, on 86k and 51k videos, respectively.  Found that overall MD had higher accuracy (99% precision @ 98% recall compared to 98% precision @ 47% recall), but that only the DeakinCams system detected ectotherms/invertebrates.

Ran MDv5a via Camelot, reviewed images in Timelapse.  Found that "MegaDetector performed just as well as manual classification", but "some manual processing is necessary to validate model outputs, with the level of human intervention varying by model selection".


<br/>**Mulero-Pázmány M, Hurtado S, Barba-González C, Antequera-Gómez ML, Díaz-Ruiz F, Real R, Navas-Delgado I, Aldana-Montes JF. Addressing significant challenges for animal detection in camera trap images: a novel deep learning-based approach. Scientific Reports. 2025 May 9;15(1):1-8.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They propose a two-model ensemble, where the first model classifies objects based on animal size (large/medium/small/micro/blank), and an "expert" model is trained for each coarse size category.  Find that on a dataset of ~600k images from Spain, a two-stage approach raises accuracy from 92% to 96% on a test set of non-training cameras.

They used MDv5 for initial labeling, and after comparing other approaches, all models are also fine-tuned MDv5 instances.  Specifically, they froze the first 10 layers of MDv5, and trained for 300 epochs.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/41598_2025_90249_Fig2_HTML_1000.jpg" width="500">


<br/>**Tjaden-McClement K, Gharajehdaghipour T, Shores C, White S, Steenweg R, Bourbonnais M, Konanz Z, Burton AC. Mixed evidence for disturbance-mediated apparent competition for declining caribou in western British Columbia, Canada. The Journal of Wildlife Management. 2025:e70040.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluated the relationship between post-fire vegetation recovery and caribou predation risk; found mixed support for disturbance-mediated apparent competition.

179 cameras deployed in 2020-2023.  Used MDv5 to streamline blank elimination; species classification was manual.


<br/>**Rechter J. Improving the domain adaptation of camera trap image classifiers using inserted animal cutouts.  Doctoral dissertation, University of Guelph, 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at copy and paste augmentation for species classifier training.  Work with two private datasets from Canada, with ~650k and 3.3M images.  Restricted analysis to a small set of classes with large support in training.  Used MegaDetector (MDv5a) to remove blanks, then to generate boxes for cutouts.  Pixels within MD boxes were segmented with SAM prior to pasting.  Trained DenseNet201 models.

Without copy and paste augmentation, replicated previous results showing substantial accuracy falloff in new cameras; they report ~30 percentage points lower accuracy and ~40 percentage points lower F1 for trans-tested models.  Found that copy paste augmentation did not significantly improve cis-tested models.  Found that synthetic images (i.e., copy-paste augmentation) improved performance in trans-tested models, and that class-balancing hurt rather than helped performance.


<br/>**Villalva P, Jordano P. A Machine Learning Application to Camera-Traps: Robust Species Interactions Datasets for Analysis of Mutualistic Networks. Ecology and Evolution. 2026 Jan 21;16(1):e72584.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Introduce a computer-vision-based workflow for assessing species-species interactions, including animal-animal and animal-plant interactions (specifically fruit consumption).  

They work with camera trap video; they use MD (version not specified, but the text implies MDv4) for blank video elimination, and review videos in Timelapse, for both species annotation and behavioral annotation (particularly fruit handling/consumption).  Found that their workflow had an overall accuracy of 0.92 in terms of the presence of behaviors of interest, but they also find that a large number of videos with behaviors of interest were missed by MD.  However, this analysis is only done at a confidence threshold of 0.8 (which is *very* high for MDv5, and even for MDv4, this is very high for difficult data with obstruction by leaves, so they were favoring precision over recall).  They include a discussion of the impacts of confidence threshold later in the paper, so the decision to favor precision overall is likely a design choice.

Code is [here](https://github.com/PJordano-Lab/Ecological-interactions-camtrap-protocol).


<br/>**Okuley OS, Aiello CM, Glad W, Perkins K, Ianniello R, Darby N, Epps CW. Improving AI performance in wildlife monitoring through species and environment-specific training: A case study on desert Bighorn sheep. Ecological Informatics. 2025 May 2:103179.**

Compare species-specific (bespoke) and general (CameraTrapDetectoR) models for identifying bighorn sheep.  Found that the bespoke model substantially outperforms the more general model with less training data; i.e., in this case, training data specificity beats training data volume.

Trained on ~350k images from the Mojave and Colorado Deserts (with data from CDFW and NPS, about 50% containing the focal species (bighorn sheep).  Most of their analyses were based on random splitting, but a smaller test set was set aside for out-of-domain testing.  Classified whole images.  For sheep/not-sheep classification, their custom model yields ~80% accuracy (improving with further site-specific fine-tuning0, CameraTrapDetectoR yields 50%-60% accuracy.

Custom model is a fine-tuned Xception in Keras.  

Model training code is [here](https://github.com/wtglad/deep_sheep).


<br/>**Sharpe CR, Hill RA, Chappell HM, Green SE, Holden K, Fergus P, Stephens PA. Increasing citizen scientist accuracy with artificial intelligence on UK camera trap data. Remote Sensing in Ecology and Conservation. 2025 May 5.**

Evaluate citizen-scientist accuracy on MammalWeb data, and show that a hybrid human/AI workflow can produce higher accuracy than human classifications alone.  Use Conservation AI for AI analyses.  Found that registered users' accuracy was 94%, but anonymous users (who may be the same users, but working on the mobile platform) had an accuracy of 55%.  AI accuracy was 78%.  Used a variety of heuristics to determine agreement between AI and humans, and found that for sequences with agreement, accuracy was between 95% and 98%, potentially allowing retirement of those sequences without expert review.


<br/>**Jolin E. Quantifying Ecological Processes Predicting Barren-Ground Caribou (rangifer tarandus groenlandicus) Occurrence Across a Heterogenous Northern Indigenous Protected and Conserved Area.  MS thesis, 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Use camera traps to assess the importance of apparent competition and other ecological factors on caribou population and land use in the Northwest Territories.  Found evidence for "a localized seasonal shift in the relative importance of ecological processes, where top-down pressures exerted by gray wolves were the dominant driver of winter caribou occurrence."

Used MDv4.1 in WildTrax to eliminate blanks, and used the image blurring functionality in WildTrax to blur human images.  They used a threshold of 0.15 for blank removal.  Highlight that in open tundra environments, nearby caribou are detected effectively, but MD will miss very distant caribou.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/jolin-2025-caribou_1000.jpg" width="500">


<br/>**Neave G, Murphy B, Rangers T, Davies H. Exotic megaherbivores as ecosystem engineers in Australian savannas: do they facilitate predator movement?  Authorea preprint, 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to compare predator activity on game trails vs. nearby undisturbed vegetation (&lt;60m away).  Found that "dingoes and cats were 34 times, and 6 times more likely to be detected on game trails than in adjacent vegetation, respectively, suggesting these predators preferentially use game trails".

Used MDv5a and Timelapse for image review.


<br/>**Li HX, Zhang M, Meng DY, Geng B, Li ZK, Huang CF, Li WK, Jiang HL, Wu RH, Li XW, Chen BH. An automatic identification method of common species based on ensemble learning. Ecological Informatics. 2025 Jan 25:103046.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose an ensemble learning approach for species classification, combining ResNet-18, ResNeXt-50, and ViT-Base on Snapshot Serengeti and Camera CATalogue (500k images).  They train separate models for "common species" (with a single "rare species" class) and "all species" (with labels per class, but rare species predictions were still condensed into a single "rare species" output label).  Trained on S1-S6, treated S7-S11 as test data (they acknowledge that they come from the same sites).  Because their goal is to have high precision on common species, their ensembling method basically looks for unanimous prediction across all three models.  Classify whole images.  With the caveat that "out of sample" is still just a temporal split on the same cameras, they report that "on the out-of-sample test set, all species except for Zebra, Buffalo, and [Grant's Gazelle] had a recall of over 95%. Apart from [Grant's Gazelle], the precision for the other species was above 90%."


<br/>**Trevathan J, Tan WL, Xing W, Holzner D, Kerlin D, Zhou J, Castley G. A computer vision enhanced IoT system for koala monitoring and recognition. Internet of Things. 2025 Jan 1;29:101474.**

Deploy GPS-connected cameras for koala monitoring, and train a koala detector that runs in the cloud.  The paper is not primarily about ML, it's more about the practicality  and logistics of assembling a real-time monitoring system (everything from cost to insect infestation of the cameras).  But they also train YOLOv5 and YOLOv8 models for koala detection, so, I'm including it here.


<br/>**Bruce T, Amir Z, Allen BL, Alting BF, Amos M, Augusteyn J, Ballard GA, Behrendorff LM, Bell K, Bengsen AJ, Bennett A. Large-scale and long-term wildlife research and monitoring using camera traps: a continental synthesis. Biological Reviews. 2025 Jan 17.**

A little off the beaten path for this list, because this paper isn't specifically about AI, rather it presents the results of a [survey](https://www.dropbox.com/scl/fi/94f4l4ev2k1z9vs6y9u5i/WildObs-Camera-trap-participant-survey-Google-Forms_2023_11_14.pdf?rlkey=yy840dyu58j5n5n9buf7bqj5c&e=1&dl=0) about the use of camera traps, deployed to 132 camera trappers in Australia.  I'm just summarizing the findings related to AI (or adjacent to AI).  In fact I don't need to summarize, there's a great paragraph about this already:

<i>&ldquo;There was little evidence that the use of AI/ML computer vision (CV) to process Australian images is widespread. Only 38/132 respondents indicated they used some form of CV in their image processing. Seven of the 38 respondents who indicated they used CV reported using custom or bespoke software during data processing. Online CV models were the most frequently used CV model, with 30/38 respondents using either a globally trained detection model (MegaDetector) and/or detector plus classifier (Wildlife Insights, which itself uses MegaDetector), or interfaces with MegaDetector (e.g. tools on Ecoassist). Three used Evorta, a for-profit Australian-specific online AI model that charges per image.&rdquo;</i>


<br/>**Preiss-Bloom S, Shamon H, Ben-Ami D et al. Landscape of risk: responses of grey wolves to lethal control in a mosaic landscape. Eur J Wildl Res 71, 24 (2025).**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)

Used 60 camera traps to monitor wolf activity in Israel, specifically to assess the impact of wolf culling on wolf behavior.  Found that "Overall, culling did not deter wolves, singles or packs, from conflict zones; all zones were occupied by wolves. However, wolves shifted temporally to avoid daytime human activity and were predominantly nocturnal in high-culling areas."

Used MD to filter blanks; reviewed images in Camelot.


<br/>**Genevier EE, Price C, Evans N, Streicher JP, Downs CT. Population dynamics and morphometrics of Nile monitors along a gradient of urbanization in KwaZulu-Natal, South Africa. Journal of Zoology.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)

Evaluate whether morphological differences are evident between urban and rural populations of Nile monitors; find only insignificant differences, although urban individuals were slightly smaller.

Tried to use MDv5b, but even with a threshold of 0.05, MD wasn't very good at this and they had to review all images manually.

Breaking the fourth wall: it's great (and rare!) when authors at least mention tools that <i>didn't</i> work!


<br/>**Privett-Mendoza AG, Oganesyan S, Fisher RN, Hitchcock CJ, Clark DR, Zellmer AJ. Terrestrial mammal diversity at Hansen Dam (Los Angeles, California, USA): flood control area acts as habitat in a human-dominated landscape. Check List. 2025 Feb 14;21(1):198-215.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)

Deployed 36 cameras around the Hansen Dam flood control zone in LA; this dam creates rare riparian habitat in the LA area.  Found 15 species in this area using cameras and traps.

Eliminated blanks with MD using a confidence threshold of 0.8 (version unspecified, but given that confidence threshold, hopefully MDv4).  Species classification was done in Excel.


<br/>**Zhu R, Zhao E, Hu C, Xie J, Zhang J, Hu H. Metric learning unveiling disparities: A novel approach to recognize false trigger images in wildlife monitoring. Ecological Informatics. 2025 Mar 5:103091.**

Present methods for blank classification that are suitable for embedded devices.  Use example blank images from each camera to train per-camera models, then re-train a base embedding to facilitate generalization to new cameras.  Worked with 100k images from 30 cameras in China.  Train MobileNetV1 with triplet loss.

Code is [here](https://github.com/hzl-bjfu/AIPL/tree/master/RFTI).


<br/>**Trusca LM. Investigating suitable vision transformer models for wildlife camera trap data (Bachelor's thesis, University of Twente).**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Train species classifiers for bird species; compare DETA ("Detection Transformer with Assignment") and [OWL-ViT](https://huggingface.co/docs/transformers/en/model_doc/owlvit).  Find that "DETA performs best for known species detection, while OWLVIT offers more flexibility for handling new species".  Started with 77GB of images from the Netherlands; removed blank images from their dataset with MDv5b in EcoAssist, labeled the remaining images in Label Studio.


<br/>**Davies Walsh N, Chalmers C, Fergus P, Longmore S, Johnson B, Wich S. Comparison of a computer vision model to a human observer in detecting African mammals in camera trap images within a safari park. bioRxiv. 2025:2025-06.**

Deploy a custom YOLOv10x (in the Conservation AI app) to monitor lions, rhino, zebras, and baboons in a UK safari park.  Compare manual to automated processing, for both species classification and counting.  Find good correlation, but significant differences between human and automated counts for lions, rhinos, and baboons (but not zebras).

Run fully automated counting on 3k baboon images, find that AI reduces processing time by 82% (the time taken in the AI case is just upload and management time).  The manual case was ~1k images per hour.


<br/>**Muthivhi M, Huo J, Gustafsson F, van Zyl TL. Improving Wildlife Out-of-Distribution Detection: Africa's Big Five. arXiv preprint:2506.06719. 2025 Jun 7.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

They present methods for detecting out-of-distribution species.  "In distribution" is arbitrary here, they use the big five African safari species (buffalo, elephant, lion, leopard, rhino) as in-distribution, and impala/zebra/cheetah/giraffe/wildebeest/hippo as out of distribution (not seen in training), all from LILA.  They compare four pretrained encoders, which are fine-tuned as classifiers on the in-distribution species: SpeciesNet, MagaClassifier, BioCLIP, and an ImageNet-trained ViT, all running on MD crops (confidence threshold 0.2, presumably MDv5).

This isn't really the point of the paper, but they indicate that the ImageNet-trained backbone has the highest classification performance on the in-domain classes. (Breaking the fourth wall: I'm pretty suspicious of that result; there are a lot of hyperparameters that go into fine-tuning and this is sufficiently counter to intuition that IMO Occam's razor says something happened in the fine-tuning.  But in any case, that's not the point of the paper, so it doesn't really matter, in fact classification accuracy doesn't really matter.)

They also find that the ImageNet-trained model gives the highest performance for OOD detection, and there is not a clear winner among the several methods they tried for OOD detection for each backbone: their "energy-based", "max logit", and "nearest class mean" metrics for OOD detection all do well by various methods.

Code is intended to be [here](https://github.com/pxpana/BIG5OOD), and I think it will be, but the repo is empty as of the time I'm writing this (8/2025).


<br/>**Jack AR, Sansom WC, Wolf TM, Zhang L, Schultze ML, Scott WJ, Forester JD. Assessment of Mammalian Scavenger and Wild White-Tailed Deer Activity at White-Tailed Deer Farms. Viruses. 2025 Jul 22;17(8):1024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Characterize scavenger and deer activities around deer farms, to assess the risk of chronic wasting disease (CWD) transmission.  They monitor 14 farms in MN, WI, and PA.  Found that "interactions between wild and farmed deer at the fence line were infrequent", but "mammalian scavengers were frequently observed inside and outside of the fence".  Covariate analysis of the likelihood of wild/farmed interactions suggests that "farm location is less important than management practices".

Use MDv5 with a confidence threshold of 0.1 to eliminate blanks.


<br/>**Dussert G, Dray S, Chamaillé-Jammes S, Miele V. Paying attention to other animal detections improves camera trap classification models. Methods in Ecology and Evolution. 2026 Mar 4.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Train a self-attention mechanism to improve classification of crops in multi-crop images, i.e. they use information from one crop to inform the classification of others in an image.  Train on Snapshot Serengeti, use Snapshot Safari for OOD eval.  Use MD+RDE results from LILA (MDv1000-redwood for Snapshot Serengeti, MDv5a for Snapshot Safari).  During training, all crops with confidence > 0.5 are given the sequence-level label.  They evaluate only on images with >= 2 crops (nothing interesting would happen in the within-image attention stage when only one crop is present).

Their baseline crop classifier is DINOv2, fine-tuned via timm (although the classifier is not the important part, and they are clear that you could swap in other classifiers).  Their proposed "multi-crop attention" classifier uses the same encoder as the baseline classifier, but embeddings are first passed through a set of transformer blocks that receive information from all crops in the image.  They find that their method improves accuracy from 90% to 95% on the training dataset, and from 93% to 95% on the OOD dataset.  They admit that test is a bit artificial, because they're using sequences with a single label, so simpler heuristics to integrate data across crops might achieve similar results, but they create a multi-species synthetic data benchmark and see similar improvements.

NB: this summary is based on a biorxiv preprint of this paper.

Code is [here](https://github.com/gdussert/MCA_Classifier).

Data (distilled from LILA data) is [here](https://zenodo.org/records/15736090).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/dussert-2025-attention_992.jpg" width="500">


<br/>**Stewart PS, Hill RA, Oduor AM, Stephens PA, Whittingham MJ, Dawson W. Multi-Species Impacts of Invasive Opuntia Cacti on Mammal Habitat Use. Ecology Letters. 2025 Jul;28(7):e70163.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the impacts of an invasive cactus on 12 mammals in Laikipia County, Kenya.  "We found clear effects of Opuntia on the occupancy and activity of multiple species, with the strength and direction of effects varying according to spatial scale and environmental context".  Used MDv4 with a threshold of 0.1 to eliminate humans and vehicles before uploading to Zooniverse.  If I'm reading this right, they used a threshold of 0.98 for animal images (that seems very very very high!).  MD took them from 1.7M images to 186k images, of which 22.7k were determined to be MD false positives.

Zooniverse project is [here](https://www.zooniverse.org/projects/peter-dot-stewart/prickly-pear-project-kenya).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/stewart-cacti-2025_664.jpg" width="500">


<br/>**Boscoe B, Johnson S, Osborn A, Campbell C, Mager K. GreenCrossingAI: A Camera Trap/Computer Vision Pipeline for Environmental Science Research Groups. arXiv, July 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Describe the GreenCrossingAI project, a workflow for AI-accelerated camera trap data review designed to meet the needs of their partner ecologists.  They run MD on a local GPU (1x4090) in Windows, and image review is done in Timelapse.  Their total volume is 6.7TB, including ~1M photos and videos from 20-35 camera traps, only 40k of which contain animals.  

Unlike other papers on this list, this is more like a practical experience report describing an end-to-end workflow, rather than a research paper per se.


<br/>**Sanderson S, Haines GE, Reimchen TE, Beirne C, Burton C, Hendry AP. Inferring bird communities on remote freshwater lakes through time-lapse imagery. Canadian Journal of Zoology. 2025 Apr 14.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They are trying to replace manual observation with timelapse imagery to monitor waterbirds in BC.  They find that MDv4 (with thresholds of 0.1 or 0.8) does not work well on their images.  Found a recall of 0.55 and a precision of either 0.64 or 0.025 at a MDv4 threshold of 0.1.  Conclusion: "overall, MegaDetector v4.1 performed poorly for our application".  They found that timelapse imagery (after manual review) was effective in capturing the maximum daily counts that were recorded by on-site observers.

Based on the sample images they show, I think MDv5 would do a lot better, but would still miss an unacceptable number of birds.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/sanderson-birds-2025.jpg" width="500">


<br/>**Miles H. Spatiotemporal Patterns of Large Mammal Presence in a Megafire Impacted Landscape of Western Oregon.  Oregon State University thesis, 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the response of elk and black-tailed deer after a megafire in Oregon, using 56 camera traps.  Find that "black-tailed deer displayed a clear preference for unburned and lowseverity areas, particularly in the fall, likely due to sustained forage availability and cover. Conversely, Roosevelt elk favored moderately burned areas exhibiting heterogeneous landscapes that balanced forage availability with sufficient structural complexity for cover".

Collected 3-image bursts and 5-minute timelapse images.  Used MDv5 to eliminate blanks, with a threshold of 0.75 (that's very very high!).  Acknowledgements suggest that the total data set was ~10M images.


<br/>**Santoro S, Gutiérrez-Zapata S, Calzada J, Selva N, Marín-Santos D, Beery S, Brandis K, Fernández de Viana I, Meek P, Mortelliti A, Revilla E. Essential tools but overlooked bias: Artificial intelligence and citizen science classification affect camera trap data. Methods in Ecology and Evolution. 2025.**

Collected camera trap data from Spain, had ~1.1M labeled into 18 categories (mostly species) on Zooniverse.  Trained EfficientNet-B5 on ~400k training images @ 640px (whole images), compared to DeepFaune 1.2 (YOLOv8s multi-class detector).

Compared volunteers and AI on classification accuracy: found that volunteers had higher precision, but AI models showed higher recall at night.

Also compared occupancy analyses using volunteer labels and both classifiers.  There wasn't a consistent theme here across taxa, volunteers and AI each over- or under-estimated occupancy for some taxa.  Found that precision was the strongest driver of model accuracy.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/santoro-2025-mee370132-fig-0004-m_700.jpg" width="350">


<br/>**Hoefer S, Allen-Ankins S, McKnight DT, Nordberg EJ, Schwarzkopf L. Sensors versus surveyors: Comparing passive acoustic monitoring, camera trapping and observer-based monitoring for terrestrial mammals. Methods in Ecology and Evolution. 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare PAM with observer-based monitoring and camera traps for mammalian biodiversity monitoring.  Found that "for detecting species in the entire mammal community, observer-based monitoring performed the best, followed by camera trapping and then passive acoustic monitoring. However, when focusing on vocal mammals only, all methods showed comparable performance".

Deployed ARUs at six sites in Australia.  Conducted observer-based surveys at the same sites (specifically, for plots at each site near the ARU); observer-based methods included a variety of physical traps, plus nocturnal spotlighting and incidental manual observation.  Camera traps were placed on each plot at each site.  

PAM data was processed via a custom classified trained on BirdNET feature embeddings.  Images were processed with MegaDetector and Timelapse; version is unspecified, but it indicates that the Timelapse default confidence was 0.8, suggesting MDv4.  They used a MD confidence value of 0.5 (which would be a safe threshold for MDv4).

"We identified a total of 45 species of mammals, of which 17 were classified as ‘vocal mammals’. For all mammals combined, OBM recorded the highest species richness (45/45 species), followed by camera traps (25/45 species), PAM using all available audio (17/45 species) and PAM using audio matching the survey period only (13/45 species). Overall, OBM detected 11 unique species not detected by any other method. The highest number of vocal mammals were detected by PAM using all audio (17/17 species) and OBM (17/17 species), followed by PAM using audio recorded only during the survey period (13/17 species), and camera traps (11/17 species)."

They also evaluated the time cost of each method; OBM was gobs more time-consuming than PAM or camera trapping: " the time investment per survey day for PAM and camera traps amounted to less than 0.1% and 4.6% of OBM's time, respectively, with PAM taking 1.8% of the time required by camera traps. With 4032h of OBM (45 species detected), 299h of PAM (17 species), and 181h of camera trapping (25 species), detection of each individual species took 90h for OBM, 18h for PAM and 7h for camera trapping."


<br/>**Miller S, Kirkland M, Hart KM, McCleery RA. Mammalian scent lures fail to increase detections of invasive Burmese pythons (Python bivittatus). Management of Biological Invasions. 2025;16.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

It's known that live animal lures can increase python detection; this study asked whether scent lures (specifically rabbit scent) could have the same impact.  They found that scent lures did not attract more pythons than control stations, although it did increase native snake detection, likely by increasing rodent density around the lures.  Set up 21 paired plots (control/scent), with camera traps at each site.  Captured timelapse images @ 1min intervals. Used MDv5 with a threshold of 0.05.  Collected a total of ~4.8M images, with only 1546 containing snakes, representing 11 python detections and 662 non-python snake detections.


<br/>**Huo J, Muthivhi M, van Zyl TL, Gustafsson F. Nearest-Class Mean and Logits Agreement for Wildlife Open-Set Recognition. arXiv preprint arXiv:2510.17338. 2025 Oct 20.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose a method for identifying novel taxa in camera trap images by comparing feature space with logit space: "this study aims to develop an uncertainty measure for a model’s predictions by
evaluating the agreement between two prediction heads".  They use BioCLIP 2 as their embedding space.  Evaluate on images from both LILA (dataset unspecified) and [TreeOfLife-10M](https://huggingface.co/datasets/imageomics/TreeOfLife-10M).  Used MD for cropping the LILA images, with a threshold of 0.5.  They use a unique approach for train/test splitting, based on visual clustering (with DINOv2) rather than locations.  For the open-world experiments, they select visually similar species.


<br/>**Jeon S, Mai Z, Tian H, Bakshi V, Wang L, Hou J, Zhang P, Chowdhury A, Chao WL. Continually Adapt or Not (CAN)? A Continual Learning Benchmark of Camera Trap Species Classification over Time. NeurIPS 2025 Workshop for Imageomics: Discovering Biological Knowledge from Images Using AI.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Simulate online model adaptation using 546 cameras from 17 LILA datasets.  Compare zero-shot BioCLIP 2, an oracle trained on all data, and an accumulated model trained sequentially.  Found that:

* "BioCLIP 2 already generalizes well—over 30% of cameras exceed 90% accuracy" but "another 30% remain below 80%".
* "Despite full-data training, the oracle occasionally falls below zero-shot accuracy due to severe class imbalance and limited samples"

No strong conclusions about adaptation, the theme isn't really "this is the best way to do online adaptation", rather something more like "adaptation is copmlicated".


<br>**Kim Y, Kim CH, Yun CS, Joo GJ. Advancing Wildlife Image Analysis: A Graph Attention Contrastive Learning Approach for Region-Specific Mammal Classification. bioRxiv. 2025:2025-09.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Used 60k images from Korea across four classes (boar, goral, deer, and other) (15k images per class).  Used MD (v5 implied, because they mention YOLOv5) for cropping.  Create a separate validation set that's the same size (15k images for each of the four classes), plus 15k non-animal images.

Propose a novel "graph attention contrastive learning" architecture for classification, that uses three encoders: a graph attention encoder, a ViT, and BERT (for text descriptions).

Compare performance on the validation set to Wildlife Insights, it looks like without any class remapping, so not surprisingly for some species (particularly goral) lots of images are "misclassified as other" by WI.  Overall, results are similar for boar and non-animal images; WI has a higher misclassification rate for deer and goral.  Because no mapping is applied (other than, presumably, geofencing), any misclassification or non-species-level prediction is considered an error.


<br>**Preiss-Bloom S, Shamon H, Amir Z, Ben-Ami D, Dayan T. Human disturbance thresholds determine the ecological role of an apex predator. Scientific Reports volume 15, October 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We examined whether apex predators still regulate prey and mesopredators in the large mammal community of the Golan Heights" ... "We found that endangered mountain gazelles were most active in protected areas with higher wolf activity and consistently avoided jackals. Species-specific culling increased jackal activity but decreased boar activity in nonprotected areas, outweighing the suppressive effects of wolves. While jackal culling modestly benefited gazelles in protected areas, the positive association between wolves and gazelles was sevenfold stronger. These findings suggest that apex predators may maintain their ecological roles in fragmented landscapes up to a threshold of human disturbance, beyond which top-down regulation weakens and ecosystem function deteriorates."

Used 60 camera traps over a total of ~6k camera nights.  Processed images with MDv4.1 in Camelot.


<br/>**Fleuré V, Planolles K, Claverie T, Mulot B, Villéger S. Impact of deep learning and post-processing algorithms performances on biodiversity metrics assessed on videos. PLoS One. 2025 Aug 11;20(8):e0327577.**

![Video](https://img.shields.io/badge/-Video-orange)

This paper isn't really about ML <i>or</i> camera traps, but it's relevant, and I think it's neat, and I think someone should do this analysis for camera traps, so I'm including it.

They look at the relationship between simulated ML accuracy and biodiversity metrics (e.g. species richness, abundance) for marine video surveys.

* "For each video, we simulated an automated processing with a detection algorithm and then a classification algorithm with varying performances."
* "We first varied the processing rate of video processing with 7 levels from 0.25, 0.5, 1, 2, 5, 10, and 30 frames per second."
* For the initial (species-agnostic) detector: "The precision score of the algorithm also varied from 0.60 to 0.99 with 5 intermediate levels."
* For the species classifier: "The algorithm had an accuracy score ranging from 0.60 to 0.99 with 5 intermediate levels."

Found that:

* 1Hz was definitely enough, 0.25/0.5 missed ~0.5 species per community.
* "Total abundance was overestimated by 160% when video was processed at 1 image per second by detection and classification models with low performance (recall and precision of detection both <0.8 and classification accuracy <0.8). Even with a near perfect detection model (recall and precision both 0.99) and a near perfect classification model (classification accuracy=0.99), abundance was still overestimated by at least 128% due to false positives."
* "Species diversity, which accounts for the evenness of species abundances, was overestimated by all models although less than species richness."
* "Selecting a processing rate of 1 image per second optimizes the trade-off of minimizing false positives and subsequent misidentifications while ensuring the detection of rare species. Using a detection model with a high recall then applying a post-processing on outputs of the model classification using a strict confidence threshold eventually allows faithful estimates of key biodiversity metrics."


<br>**Henrich M, Fiderer C, Klamm A, Schneider A, Ballmann A, Stein J, Kratzer R, Reiner R, Greiner S, Twietmeyer S, Rönitz T. Camera traps and deep learning enable efficient large-scale density estimation of wildlife in temperate forest ecosystems. Remote Sensing in Ecology and Conservation. 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate DeepFaune on ~900k images from protected areas in Germany.  Find &gt;90% overall accuracy.  Automated estimation of density had variable accuracy across species, overall they express optimism about the potential for automated density estimation, even if it's not quite there yet for all species.

Ran DeepFaune 1.1 via TRAPPER.  Also used the [Distance Estimation Workbench](https://github.com/timmh/distance-estimation) to derive distance estimates for density estimation, using MDv4 with a threshold of 0.75.

"For a deep learning algorithm applied to a diverse out-of-sample dataset that included images of animal species not used to train the model, the overall accuracy of 90% was very good."

"Overall, the seasonal manual and automated population density estimates with CTDS for eight different species in 10 study areas did not differ significantly, with two exceptions: red deer in autumn and wild boar in summer in Hainich National Park."


<br>**Pautrel L, Moulherat S, Charrasse B, Debat G, Gendron L, Kellner K, Etienne MP, Gimenez O. When does temporal resolution matter? Including detection covariates in discrete-versus continuous-time occupancy and N-mixture models. bioRxiv. 2025:2025-08.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This is a case study around parameterization of spatial population models: "...we examined the effects of covariate temporal resolution, discretisation scale in discrete-time (DT) models, and interpolation methods in continuous-time (CT) models."  "Overall, our results suggest that when detectability is of ecological interest, exploring a range of temporal treatments of detection covariates, from fine-scale to coarser resolutions, can reveal complementary insights into scale-dependent patterns in detection".

They conduct their analysis over ~800k images.  They run MDv5 locally to eliminate ~350k, then use OCAPI to review the rest, which includes MDv5 and FaunIA (which I think is an OCAPI-specific crop classifier, although the citation they use only talks about DeepFaune).


<br/>**Veazey L, Latty C, Chapman Z, Hollmen TE. Applying computer vision to accelerate monitoring and analysis of bird incubation behaviors: a case study using common eider nest camera footage. Remote Sensing in Ecology and Conservation. 2025.**

Trained a custom YOLOv7 model to review nest footage, highlight challenges related to object size and recommend getting cameras as close to nests as possible.

To assemble their dataset, they first ran MDv5a via EcoAssist to eliminate blanks, used a confidence threshold of 0.4.  They label boxes (via Label Studio) as female eider, male eider, or larid (gull).  Train YOLOv7 @ 640 (they use the default size, which is the smallest in the YOLOv7 family).

Combine their custom YOLOv7 with [StrongSORT](https://github.com/dyhBUPT/StrongSORT) for continuous tracking.

There is a partially-populated repository [here](https://github.com/lindsayveazey/common-eider-ml-pipeline).  The paper indicates that model weights are available on Dryad, but I couldn't find them.


<br/>**Mononen T, Hardwick B, Alcobia S, Barrett A, Blagoev GA, Boyer S, Gonçalves P, Gottsberger B, Groner E, Ho CC, Houska Tahadlova M. An active ensemble classifier for detecting animal sequences from global camera trap data. Methods in Ecology and Evolution.**

Use image-to-image differencing and a custom model for blank/human/animal classification.  Specifically, they trained a human/non-human model and a blank/non-blank model.  Train/val split was by time, not my location.  Train each classifier as an ensemble of ResNet18 instances.  Compared to MDv5a, but did most their primary comparison based on MD results derived from 312x224 thumbnails (?).  Also evaluate MD on full images, found 91% recall @ 85% precision.  There's not a single performance comparison, and I couldn't find an aggregate performance number for their classifiers, but the gestalt is that MD is more accurate despite having not seen camera-specific data, but MD used more training data, runs slower, and requires larger images.


<br>**Yamashita TJ, Wester DB, Wardle ZM, Scognamillo DG, Schofield LR, Tewes ME, Young Jr JH, Lombardi JV. Influence of traffic volume on mammal beta diversity within the road effect zone. Biological Conservation. 2025 Nov 1;311:111428.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We aimed to assess how traffic volume and distance to highway influenced mammal beta diversity within the road effect zone. We placed camera traps along a low-traffic and high-traffic highway in Texas, USA."  "We detected fewer species around the high-volume road, which contributed to a significant difference in beta diversity between the low and high-volume roads. Additionally, community composition tended to be more variable around the high-volume road than the low-volume road."

Used MDv5a and Timelapse with a threshold of ~0.55; they indicate that MD was "95–98% accurate at identifying ghosts" (I think that's overall blank/non-blank accuracy).


<br/>**Moreno H, Gómez A, Andújar D. Deep learning-based video analysis for visitor detection and tracking in protected areas. Journal of Outdoor Recreation and Tourism. 2025 Jun 1;50:100890.**

![Video](https://img.shields.io/badge/-Video-orange)

Develop a novel method for visitor counting at five locations in a national park in Spain; cameras were a mix of IP cameras and traditional camera traps, all collecting video.  Count humans based on traversal events across vertical lines within the frame.  Because they are processing high-frame-rate video, they train a variety of custom YOLOv8/v9/v10 models) rather than using MD.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/moreno-2025-1-s2.0-S2213078025000362-gr4_lrg_700.jpg" width="350">


<br/>**Brenner LJ, Rindlaub N, Matos J, Meyler S, Pollock S, Schuetzenmeister F, Holmes ND. Real-time island biosecurity surveillance: evaluating a wireless camera network for AI-assisted early detection of invasive mammals on Santa Cruz Island, CA. Western North American Naturalist. 2025 May;85(2):365-75.**

Describe the whole wireless camera setup on Santa Cruz Island SI, and compare the wireless camera system with AI-accelerated review to the previous SD-card-with-manual-review system, find "significant improvements in data review frequency and reliability, improving the likelihood of prompt nonnative species detection. Despite higher initial equipment costs, networked cameras were cost-effective over time, outperforming traditional methods in long-term deployments."

Their cameras are BuckeyeCam X80 cameras (which use a local RF network with repeaters), with motion triggering.  Locations were baited.  Images were processed via [Animl](animl.camera), which uses MDv5a and a custom classifier (MIRA) trained on SCI data to recognize rodent/fox/skunk/bird/lizard.  Images labeled as rodent were reviewed within 24 hours by biologists.

Interesting tidbits from their findings:

* "Networked cameras captured images of all terrestrial mammals native to SCI, as well as images of domestic dogs brought to the island by visitors."
* "On average, networked cameras captured fewer images per day than SD-card cameras (12.2 vs. 34.6 photos per camera per day). This may be due to differences in baiting regimes attracting fewer animals, different trigger sensitivities across camera models, or a lower rate of false triggers in networked cameras."
* "Real-time data allowed managers to immediately notice excessive photos triggered by overgrown vegetation, wind, or shadows and either remotely adjust settings or visit the camera...".
* "Thus, for long-term (>20-month) deployments, we found that networked, wireless cameras were more costeffective than SD-card cameras, despite higher initial cost"
* "Although we did not attempt a cost-benefit analysis of integrating AI classification into our image review workflow, the addition of an island-specific classifier allowed us to prioritize review of images of rodents, likely reducing time to detection in the event of a rat incursion."
* "Our evaluation of classifier recall indicated that Megadetector and MIRA correctly identified rodents in 93% of sequences that contained at least 1 image of a rodent"

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/brenner-sci-2025.jpg" width="700">


<br/>**Villalva P, Arroyo-Correa B, Calvo G, Homet P, Isla J, Mendoza I, Moracho E, Quintero E, Rodríguez-Sánchez F, Jordano P. FRUGIVORY CAMTRAP: A dataset of plant-animal interactions recorded with camera traps. Ecology. 2024 Nov 1;105(11):e4424.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Describe "The Doñana Frugivory Camtrap Dataset", which captures video interactions between animals and vegetation.  Used a combination of MDv4, MDv5, and DeepkMeerkat for analysis, then reviewed images in Timelapse.  Data release includes interaction records, but not (AFAICT) the videos themselves.  Provide analysis of the interaction network, but the main contribution is framed as the dataset, not the ecological analysis.

Analysis code is available [here](https://github.com/PJordano-Lab/frugivory-camtrap).

An alternative version appeared as:

Homet P, Isla J, Jácome-Flores M, Mendoza I, Quintero E, Rodríguez-Sánchez F, Villalva P, Jordano P. a comprehensive, multi-method dataset of plant-frugivore interactions in a Mediterranean hotspot. Scientific Data, 2026.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/villalva-plants-2025_1095.jpg" width="700">


<br/>**Rudebjer D, Tångring T. Smartphone-Based Camera Traps: On-Device Wildlife Detection: Comparing Detection Accuracy, Bandwidth Efficiency, and Per-formance Against Traditional Camera Traps.  MS tehsis, Linkoping University, 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Develop a smartphone-based connected camera trap that runs MD on deice, and compare this to a commercial connected camera ([Qulinda](https://www.euroquity.com/en/company/qulinda-ab)).  Use time-triggered capture and a fine-tuned MDv6-yolov10-c, converted to TF Lite to run on the Android phone.  Analysis showed that the fine-tuned version was basically worse across the board than the base MD model, so they dropped the fine-tune model for practical tests.  Found that the MD-based system outperformed the Qulinda system.


<br/>**Muthivhi M, van Zyl TL. Wildlife Target Re-Identification Using Self-supervised Learning in Non-Urban Settings. arXiv, July 2025.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Propose several innovations for individual ID from camera traps.  Highlights:

* Leverage the fact that a single sequence contains multiple views of the same individual, but only use boxes that partially overlap in subsequent frames (to avoid problems with multiple animals)
* Compare a long list of encoders intended to learn similarity
* Use terrestrial wildlife data from [Wildlife Datasets](https://github.com/WildlifeDatasets/wildlife-datasets), pre-train on a private dataset from South Africa
* Crop all animals (for training and inference) for MD (version unspecified, v5 implied by threshold) at a threshold of 0.5

The main contribution is not a particular encoder or similarity metric, rather the approach to identifying training pairs from camera trap sequences.

[This repo](https://github.com/pxpana/SSLWildlife) is linked from the paper, but the repo is empty as of 2025.11.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/muthivi-2025_1384.jpg" width="700">


<br/>**Stubbs J, Balasubramaniam S, Khuvis S, Withana S, Vallabhajosyula MS, Cardone R, Garcia C, Freeman N, Guzman C, Plale B, Ramnath R. ML Field Planner: Analyzing and Optimizing ML Pipelines For Field Research. In Practice and Experience in Advanced Research Computing 2025: The Power of Collaboration 2025 Jul 20 (pp. 1-9).**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe the "ML Field Planner", a set of connected tools/infrastructure designed to facilitate ML-accelerated field ecology deployments.  Use [Tapis](https://github.com/tapis-project/) for orchestration.  As a case study, they use this system to evaluate MDv5 and MDv6-yolov9c on small animals in Ohio.  Find that when pinned to 100% precision, MDv5 outperforms MDv6 in accuracy (89% vs 82%) and recall (89% vs 41%).  Fine-tuning MDv6 closes about half the gap.


<br/>**Dussert G, Miele V, Van Reeth C, Delestrade A, Dray S, Chamaillé-Jammes S. Zero-shot animal behaviour classification with vision-language foundation models. Methods in Ecology and Evolution. 2025 May 20**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate on "CREA Mont-Blanc" (a private camera trap dataset) and Snapshot Serengeti.  CMD contains 132k images from France containing 20 species.  Used three behavioral labels for each dataset (eating/moving/resting for CMD, eating/moving/standing for SER).  Evaluate zero-shot behavior classification for CLIP, SigLIP, [WildCLIP](https://github.com/amathislab/wildclip), CogVLM, MobileVLM V2, and PaliGemma.  Prior to behavior analysis, cropped animals with MDv5.  Prompts were, e.g., "Is the animal in the image eating, moving or resting? Answer the question using a single word."  CogVLM had the highest F1 (86%) on CMD, WildCLIP had the highest F1 (89%) on SER.


<br/>**Locke VL. Ocelot (Leopardus pardalis) Survival and Toxicity-Related Threats to Survival in South Texas, USA.  Master's thesis, Texas A&M University-Kingsville, 2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

"I had three research aims: (1) estimate sex-specific six-month apparent survival of ocelots over one year old in both extant breeding populations in the United States; (2) use population projections to estimate sensitivity of abundance and population growth to variation in ocelot kitten survival; and (3) determine exposure of ocelots, bobcats, and coyotes to toxicity-related threats to survival, namely anticoagulant rodenticides (ARs) and lead." ... "I detected ARs in 8 of 39 (20.5%) of all tested liver samples, and 3 of 5 (60%) of ocelot liver samples contained at least two AR compounds. One liver from an ocelot male had a level of an AR 4x that of a toxicosis-related death in a bobcat reported in another system. These findings represent the first detections of ARs in South Texas and the first detection in the federally endangered ocelot."

Ran 466 cameras across ~58k trap-nights.  Used MDv5 + SpeciesNet, and used Timelapse for image review.  (Full disclosure: the thesis preview ended literally at the end of the sentence about image review, so it's possible that the next sentence was "all of those models were awful".  But... it seems like this work used MDv5 and SpeciesNet.)


<br/>**Appel CL, Subramanian A, Koning JS, Ngosi M, Sullivan CM, Levi T, Lesmeister DB. Developing custom computer vision models with Njobvu-AI: A collaborative, user-friendly platform for ecological research. Ecological Applications. 2025 Sep;35(6):e70096.**

Describe a no-code tool for image review and custom model training.  They used it to train a multi-class detector (YOLOv4) on 37 species from Malawi, using ~34k training images.

Re: classification... "our model had overall macro-averaged precision = 0.64 ,macro-averaged recall = 0.76, and macro-averaged F1 = 0.63, calculated for 32 species classes".

Re: detection... "our model had similar sensitivity to the MegaDetector v5 model but lower specificity".

Code is [here](https://github.com/sullichrosu/Njobvu-AI).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/appel-njobvu-2025_862.jpg" width="600">


<br/>**Katayama LS. Wild Ungulate Impacts on Ranchlands and Across Managed Landscapes in the Hawaiian Islands.  Master's thesis, University of Hawai'i at Manoa.  2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"This thesis examined the relationship between wild ungulate abundance, forage availability, and land-use classifications across the Hawaiian Islands. We investigated how wild ungulate presence affects
forage loss and plant community composition using game cameras, exclusion cages, and vegetation surveys. Results indicate that while elevation is the primary driver of forage availability, wild ungulate detections were associated with reduced vegetation biomass at many sites, consistent with rancher concerns regarding overgrazing by wild ungulates."

Used MDv4.1, reviewed images in Timelapse.


<br/>**Burgstahler K. Climatic Adaptability and Resiliency of North American Sagebrush-Steppe Mammals and Birds.  Master's thesis, Washington State University.  2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"...we examined how fire and habitat characteristics of sagebrush patches influence the distribution of sagebrush-associated, grassland-associated, and generalist mammals and birds across the Columbia Basin. Over four spring-summer field seasons (2021-2024), we surveyed 155 burned and unburned sagebrush sites using a combination of camera traps, avian point count surveys, and vegetation surveys. From these data, we assessed how recent (within 20 years of survey) fire and habitat characteristics affect the site use and abundance of wildlife using occupancy models and generalized linear models. We documented 22 avian and mammalian species during camera trap surveys and 77 avian species during point counts. Despite documenting many species within burned sites (86), we found sagebrush-associated passerines and several other species at higher abundances in unburned sites. Within burned patches, fire age, annual grass cover, and forb cover were important drivers of site use and abundance, and responses to fire and habitat characteristics varied among taxa and degree of specialization."

Used MD (likely v4, based on timing) to separate animals/blanks/humans.


<br/>**Singh S. Will a Tale of Two Cats Become a Tale of One? Canada Lynx and Bobcat Density and Dynamic Occupancy in a Mountain Ecosystem.  Master's thesis, Washington State University.  2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"Here, we use camera trap data in combination with spatially-explicit capture-recapture and dynamic occupancy models to examine how climate influences density and abundance, and colonization-extinction dynamics of two potentially interacting species – the cold-adapted Canada lynx and the warm-adapted bobcat – at a range periphery in a montane ecosystem within northcentral Washington." ... "Decreasing winter snow depths reduced lynx colonization probabilities and increased bobcat colonization probabilities. In the short-term, our results suggest fairly stable occupancy dynamics for both species. However, in the long-term, we suggest that the interplay of climate change with our documented colonization and extinction dynamics will result in lynx range contractions and bobcat range expansions."

Used MD (likely v4.1 based on timing) for coarse category separation, reviewed images in Windows Explorer.


<br/>**Mahmoud M. Montane Carnivore Detection and Occupancy in the High Oregon Cascades.  Master's thesis, Washington State University.  2025.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We completed a state-wide survey of carnivores, including bobcats, mountain lions, coyotes, Sierra Nevada red fox, and martens in the highest-elevation area of Oregon, along the Cascade crest, using passive camera traps during
the summers of 2023 and 2024." "...we suggest the best way to monitor the Sierra Nevada red fox is using on-trail cameras and scat surveys and we also suggest that the Three Sisters area of the Oregon Cascades may serve as climatic refugia for specialist species and therefore may require further protections (e.g., recreation management) to combat indirect and direct effects associated with climate change."

Used MD (likely v4.1 for some data, v5 for later data, based on the years used in citations) for separating coarse categories.  


<br/>**Novoa FJ, Ayala M, Infante-Varela J, Ibarra JT, Díaz J, Altamirano TA, Gálvez N. Tree-Cavity Denning of Güiña (Leopardus guigna) and Breeding Productivity From Camera Trap Records. Ecology and Evolution. 2025 Sep;15(9):e71723.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They use camera trap to explore the breeding activity and habitat preferences of kodkods (aka güiña) in Chile.

They did two camera trap studies:

* One where they placed a camera trap in front of a single tree cavity where they observed cubs, collecting lots of images and video.
* One where they placed cameras at 437 unique locations from 2012-2024, to monitor activity on the forest floor.

They used AddaxAI (EcoAssist at the time) to run MD (threshold 0.01, MDv5a implied), and classify species in Timelapse.

"We recorded the first photographic evidence of güiña denning inside a tree cavity, located in a standing dead tree in a second-growth forest stand."

"The presence of large-decaying trees and snags, large cavities, and high canopy cover may influence güiña's habitat selection, providing shelter and food availability for its kitten/cub."


#### <i>Papers from 2024</i>

<br/>**Singh S, Thornton D, Welfelt L. Temperature driven density gradients of two congeneric felids reveal contrasting responses to climate change at a range margin. Scientific Reports. 2025 Nov 27.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We use camera traps and spatially-explicit-capture-recapture modeling to examine how climatic gradients influence current and future patterns of density, abundance, and density overlap between ...  cold-adapted Canada lynx and warm-adapted bobcats - at a range margin in Washington, United States. Temperature drove density patterns along the range margin, with lynx densities declining and bobcat densities increasing as a function of temperature."

Deployed 72 double-sided camera stations (144 cameras overall) along human-created movement corridors.  Used MD to eliminate non-human images.


<br/>**Clarfeld LA, Gieder KD, Fuller A, Miao Z, Sirén AP, Webb SM, Morelli TL, Wilson TL, Kilborn J, Callahan CB, Prout LS. DeepFaune New England: A Species Classification Model for Trail Camera Images in Northeastern North America. Ecology and Evolution. 2025 Nov;15(11):e72174.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)

Trained a DINOv2 ViT to recognize 24 categories relevant to the Northeastern US.  Used regional datasets, several LILA datasets (NACTI, ENA24, CCT), and iNat.  Used MDv5a for cropping, trained only on crops with confidence above 0.75.  Kept false positives for a dedicated "no species" class.

Compared to SpeciesNet, found that SpeciesNet did OK, but worse than RFNE (.97 F1 vs. 0.9 F1).
 
Code is [here](https://code.usgs.gov/vtcfwru/deepfaune-new-england).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/clarfeld-dfne-2026_1000.jpg" width="500">


<br/>**Magaldi H, Cornette R, Tibesigwa JJ, Katumba R, Rugonge H, Amarasekaran B, Anderson N, Cappelle N, Cardoso AW, Cornélis D, Deschner T, Fonteyn D, Garriga RM, van Lunteren P, Rufray X, Vanthomme H, Zwerts JZ, Krief S. DeepForestVision: Automated wildlife identification for camera traps of African tropical forests. Ecological Solutions and Evidence, 2025.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![SpeciesNet](https://img.shields.io/badge/-SpeciesNet-yellow)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Train a classifier for 33 categories of African forest taxa, on ~2.8M images and ~222k videos from partners, also data from LILA and WI, spanning 63 locations in 11 countries.  Used MDv5 for cropping (threshold 0.8), used DINOv2 for feature extraction.  Compared to Mbaza, Zamba, and SpeciesNet, found that DeepForestVision outperformed all of them by a significant margin.

Code is [here](https://github.com/MNHN-OFVI/DeepForestVision).


<br/>**Dorne E, Qi J, Bull P, Stephens C, Bessone M, Debetencourt B, Fruth B, Morgan D, Palmer MS, Sanz C, Wendefeuer J. Zamba: Computer vision for wildlife conservation. Python in Science Conference, 2025 2025 Sep 5 (pp. 85-111).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe the [Zamba](https://github.com/drivendataorg/zamba) package and [Zamba Cloud](https://www.zambacloud.com/) app.

They describe Zamba's video classification approach, using 250k videos from Africa (half from [Chimp&See](https://www.zooniverse.org/projects/sassydumbledore/chimp-and-see), half from private sources).  Describe an EfficientNetV2 approach that aggregates frame-level predictions, and a video-native [SlowFast](https://github.com/facebookresearch/SlowFast) approach (neither is "better"; they are both available in the Zamba package).  To select frames for both training and inference, they distill MegaDetector into "MegaDetectorLite" (YOLOx-tiny @ 640px), and take the 16 frames per video that MDLite says are most likely to contain animals.

They also describe Zamba's image classification approach, which uses MDv5 (not MDLite) for both training and inference.  Their base classifier is trained on ~7 images from LILA (more or less all the camera trap datasets that were available at the time).  Harmonized datasets into 178 categories.  Compared ConvNeXt, BEiT, EfficientNet, LeViT, and ViT, found that ConvNeXt V2 performed best.


**Aguirre I, Hood GA, Westbrook CJ. Short-term dynamics of beaver dam flow states. Science of The Total Environment. 2024 Feb 9:170825.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assess the impact of short-term events (particularly rainfall and wildlife activity) on flow states at beaver dams.  Find significant short-term effects of weather, but no short-term effect of wildlife activity.  Placed five camera traps at beaver dams in Alberta.

Used MDv5a, MDv5b, and CameraTrapDetectoR, reviewed images in Timelapse where any two of the three indicated that an image contained an animal.  Evaluated AI models on a random sample of 3206 images.  "In terms of accuracy, the best model was MDv5b with 0.96, and in terms of precision, the best model was MDv5a with 0.47."


<br/>**Brookes O, Mirmehdi M, Stephens C, Angedakin S, Corogenes K, Dowd D, Dieguez P, Hicks TC, Jones S, Lee K, Leinert V. PanAf20K: A Large Video Dataset for Wild Ape Detection and Behaviour Recognition.  International Journal of Computer Vision, 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Describe the [PanAf20K dataset](https://obrookes.github.io/panaf.github.io/), with 7M frames from 20k camera trap videos of chimps and gorillas at 14 sites, with boxes, tracking IDs, and behavior labels.

Report benchmark results for ape detection and behavior recognition.  For detection, compare MegaDetector to several COCO-pretrained, fine-tuned detectors.  Fine that MD performs best in terms of overall mAP, but custom models trained for this task perform better for small objects and at very high recalls.  Compare a variety of architectures for behavior recognition, but results are complex and there's not a single winner.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/panaf20k_1000.jpg" width="500">


<br/>**Smith J, Wycherley A, Mulvaney J, Lennane N, Reynolds E, Monks CA, Evans T, Mooney T, Fancourt B. Man versus machine: cost and carbon emission savings of 4G-connected Artificial Intelligence technology for classifying species in camera trap images. Scientific Reports. 2024 Jun 24;14(1):14530.**

The first paper I've seen to look at the cost savings associated with deploying AI for a camera trap project, and <i>also</i> the first paper I've seen to look at the carbon benefits of connected cameras.  Two totally new things in one paper!

They deployed 200 cameras on Kangaroo Island to monitor feral cats; they highlight that servicing all 200 cameras requires four staff-person-days (every time).  Compare a traditional (all-manual approach), traditional cameras with eVorta AI, and connected cameras with eVorta AI via modeling.  Their models suggest that after a three-year deployment, AI alone provides a 10% cost reduction; AI + connectivity provides an 80% cost reduction.  Also find that eVorta AI is around human partity for the focal species (cats).


<br/>**Zeuss D, Bald L, Gottwald J, Becker M, Bellafkir H, Bendix J, Bengel P, Beumer LT, Brandl R, Brändle M, Dahlke S. Nature 4.0: A networked sensor system for integrated biodiversity monitoring. Global Change Biology. 2024 Jan;30(1):e17056.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe a multimodal system for ecosystem monitoring that includes:

* A novel radio tracking system for bats
* Off-the-shelf collars for birds and small mammals
* A novel [bioacoustics system](https://github.com/umr-ds/BirdEdge) for birds that uses Jetson HW for edge inference
* A novel bioacoustics system for bats
* Camera traps, with a custom EfficientNetV2 that runs on MD crops
* Novel light traps for insects
* A novel radar system for insect monitoring
* A novel tree monitoring IoT device (monitoring, e.g., humidity and growth)
* Some remote sensing data
* Some citizen science data

...all flowing into a common DB.

That's a lot of modalities!

Code is [here](https://github.com/Nature40).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/zeuss-nature40-camera-traps_1000.jpg" width="500">


<br/>**Liu L, Mou C, Xu F. Improved Wildlife Recognition through Fusing Camera Trap Images and Temporal Metadata. Diversity. 2024 Feb 23;16(3):139.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Integrate time metadata (as a cyclical encoding from midnight to midnight) directly into a modified ResNet-50 ("Temporal-SE-ResNet50").  Evaluate on Snapshot Cambdeboo, Snapshot Serengeti, and Snapshot Mountain Zebra.  Looks like their splitting was random (i.e., not by location).  Operated at 224x224.  Achieved a bump of a couple percent using timestamps, though it's hard to say whether that would hold when validating across locations.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/liu-diversity-16-00139-g002_800.jpg" width="500">


<br/>**Bakana SR, Zhang Y, Twala B. WildARe-YOLO: A lightweight and efficient wild animal recognition model. Ecological Informatics. 2024 Feb 23:102541.**

This is not camera-trap-related, but it's close, and it includes a dataset that <i>could</i> be useful for camera trap applications, so I'm including it.

Introduce modifications to YOLOv5s (as in, literally modifying the backbone, this is a way-in-the-weeds object detection paper), to improve its suitability for wildlife monitoring applications.  Their changes are reasonable (swapping a few layers and a few convolutions out for different layers/convolutions), but I'm not clear on why they're particularly tailored for wildlife applications.  Evaluate on COCO, [Fishmarket](https://universe.roboflow.com/roboflow-100/fish-market-ggjso), and a novel [Wild Animal Facing Extinction](https://data.mendeley.com/datasets/vhmvfbgvxj/2) dataset (7634 mammals in daytime, Web-sourced, non-camera-trap images, with boxes).


<br/>**Nepovinnykh E, Eerola T, Kälviäinen H, Chelak I. NORPPA: novel ringed seal re-identification by pelage pattern aggregation. In Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision 2024 (pp. 1-10).**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Propose methods for individual ID of ringed seals in camera trap images.  First segment with a Mask R-CNN that was fine-tuned on a very similar species, then use a custom U-Net to segment edges in the masked seal, then use both [HardNet](https://arxiv.org/abs/1705.10872) (trained on matching image pairs) and [AffNet](https://github.com/ducha-aiki/affnet) to extract features that are used for querying the database of individuals.  Evaluate on a dataset of 2080 images of 57 individuals.  Find that their method outperforms HotSpotter on top-1, top-3, and top-5 accuracy metrics.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/nepovinnykh-seals_972.jpg" width="500">


<br/>**Straka J, Hruz M, Picek L. The Hitchhiker's Guide to Endangered Species Pose Estimation. In Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision 2024 (pp. 50-59).**

Compare methods for pose estimation on species for which we don't have lots of labeled examples, including generating synthetic data with Unity.  Find that "the best approach is to pre-train on domain-related data enriched with synthetic data and fine-tune it with any available real data".

Code for image generation is [here](https://github.com/strakaj/Synthetic-animal-pose-generation).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/straka-synthetic-lynx_746.jpg" width="500">


<br/>**Schindler F, Steinhage V, van Beeck Calkoen ST, Heurich M. Action Detection for Wildlife Monitoring with Camera Traps Based on Segmentation with Filtering of Tracklets (SWIFT) and Mask-Guided Action Recognition (MAROON). Applied Sciences. 2024 Jan 6;14(2):514.**

![Video](https://img.shields.io/badge/-Video-orange)

Build on their previous segmentation/tracking work ([SWIFT](https://www.sciencedirect.com/science/article/pii/S1574954122002448?casa_token=OK6Bv6MWsAEAAAAA:kF3urNCgz4leTq54RDoDLsVIkG8TMglyOaB5VdjozR1leXMuKkUmh3jHjxrQccgKmW0lxsWuPQ)) and add a novel architecture (MAROON) for action detection on top of the SWIFT masks.  Evaluate on three datasets of O(50) videos each, with O(10) behavior classes.  "The data presented in this study are available on request from the corresponding author".

Also see the first author's PhD thesis (Schindler F. Instance Segmentation, Tracking and Action Detection of Animals in Wildlife Videos.  Doctoral dissertation, Universitäts-und Landesbibliothek Bonn, 2024).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/swift-maroon-behavior_1000.jpg" width="500">


<br/>**Nazir S, Kaleem M. Object classification and visualization with edge artificial intelligence for a customized camera trap platform. Ecological Informatics. 2024 Jan 2:102453.**

Evaluate MobileNetV2 running on a Pi for species classification.  Evaluate on a Web-sourced (non-camera-trap) dataset, as well as a two-location camera trap dataset from Florida ("[Florida Wildlife Camera Trap Dataset](https://www.crcv.ucf.edu/research/projects/florida-wildlife-camera-trap-dataset/)") (\~100k images).  Classification accuracies were high even with MobileNetV2, but splitting was random (i.e., not by location), so a little hard to evaluate.


<br/>**Alison J, Payne S, Alexander JM, Bjorkman AD, Clark VR, Gwate O, Huntsaar M, Iseli E, Lenoir J, Mann HM, Steenhuisen SL. Deep learning to extract the meteorological by-catch of wildlife cameras. Global Change Biology. 2024 Jan;30(1):e17078.**

Train models to classifier weather conditions from camera trap images in South Africa and Switzerland (overcast, sunshine, hail, snow), find \~92% accuracy on cameras not seen in training, and 94% accuracy for a two-class problem (overcast vs. sunshine) on a novel location (Norway).  Total dataset is \~9k images.  Train MobileNet and ensemble over five seeds.

Data is [here](https://zenodo.org/records/10137731).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/alison-2024_1000.jpg" width="500">


<br/>**Mao W, Li G, Li X. Improved Re-Parameterized Convolution for Wildlife Detection in Neighboring Regions of Southwest China. Animals. 2024 Apr 10;14(8):1152.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train a multi-class detector on common species in SWG Camera Traps.  Replace the later stages of YOLOv6-N with custom branches, reporting a 3.1% mAP improvement over YOLOv6-N.  Report a rather scorching 300fps on an RTX 2060, also walk through deployment on a Jetson device.  It's not clear whether their modifications are specific to wildlife, or whether they are just proposing improvements to YOLOv6-N; they see improvements on Pascal-VOC as well.  Train/val/test split appears to have been by image, not by sequence or location, so YMMV.


<br/>**Ma Z, Dong Y, Xia Y, Xu D, Xu F, Chen F. Wildlife Real-Time Detection in Complex Forest Scenes Based on YOLOv5s Deep Learning Network. Remote Sensing. 2024 Apr 11;16(8):1350.**

Modify YOLOv5s to improve performance on a camera trap dataset of 14k images in 14 species categories from China.

They refer to their modified YOLOv5s as "WL-YOLO"; the overall structure is the same, but each module has been replaced.  Report a significant speedup and an increase in mAP compared to YOLOv5s, and report mAP comparable to a \~50x larger Faster R-CNN implementation.  Train/val/test split appears to have been by image, not by sequence or location, so YMMV.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/remotesensing-16-01350-g012_1000.jpg" width="500">


<br/>**Tjaden-McClement, K. G. (2024). Understanding drivers of caribou decline and feral horse dynamics in the Chilcotin Plateau of British Columbia (Doctoral dissertation, University of British Columbia). 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the impact of fire on caribou populations in BC, and the impact of feral horses on moose and mule deer populations in BC.  Find that wildfires may be partially driving caribou decline, but find no evidence that feral horses are impacting moose/deer populations.

179 cameras deployed in 2020-2023.  Used MDv5 to streamline blank elimination; species classification was manual.


<br/>**Dussert G, Miele V, Van Reeth C, Delestrade A, Dray S, Chamaille-Jammes S. Zero-shot animal behavior classification with image-text foundation models. bioRxiv. 2024:2024-04.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at behavior classification in camera trap images using foundation models  Test with \~132k images labeled on Zooniverse with behavioral tags (eating, moving, resting).  Use MDv5 for cropping prior to zero-shot classification.

For image-text models, they ask the model for similarity scores with captions like "a camera trap picture of an animal eating".  Highest accuracy among off-the-shelf models is 91% (SigLIP), find \~92.5% accuracy for [WildCLIP](https://github.com/amathislab/wildclip) (which is trained on camera trap images).

For LLMs, they ask "is the animal in the image eating, moving, or resting?".   Highest accuracy is 97% (CogVLM).

Code and data will be available on [Zenodo](https://doi.org/10.5281/zenodo.10925926), but are not available as of the time I'm writing this summary.


<br/>**Yang DQ, Meng DY, Li HX, Li MT, Jiang HL, Tan K, Huang ZP, Li N, Wu RH, Li XW, Chen BH. A systematic study on transfer learning: Automatically identifying empty camera trap images using deep convolutional neural networks. Ecological Informatics. 2024 Feb 17:102527.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Evaluate alternative fine-tuning strategies when transfer-learning from ImageNet-trained models to camera trap data.  Evaluate on Snapshot Serengeti and a dataset from 218 cameras in China.  Use ResNext-101 for all their experiments.  Splitting was by sequence, but not by location.  Evaluate both binary and 10-species classification tasks.

Find a benefit to selecting layers beyond just the fully-connected layer for fine-tuning, also find that the optimal layers to update vary depending on the dataset.  Using 20k target-domain samples, their optimal layer selection approach gives around a 3% accuracy boost compared to just updating the fully-connected layer (92.9% --> 95.5% for Snapshot Serengeti).

(NB: I'm including the "LILA" tag here because they used Snapshot Serengeti, but in full disclosure, they report downloading the older Snapshot Serengeti data from Dryad.)


<br/>**Celis G, Ungar P, Sokolov A, Sokolova N, Böhner H, Liu D, Gilg O, Fufachev I, Pokrovskaya O, Ims RA, Zhou W. A versatile, semi-automated image analysis workflow for time-lapse camera trap image classification. Ecological Informatics. 2024 Mar 26:102578.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe a classification pipeline for arctic images that contain distant animals.  Use MDv5 prior to classification; assess the benefit of TTA, tiling, and RDE; find complementary benefits of each (i.e., TTA and tiling were trivially worth it, RDE improved accuracy and was probably worth it.)  Before training a species classifier, train a binary junk/not-junk model on crops to eliminate additional MD FPs.  Evaluate on <i>years</i> of data not seen in training, but not on <i>cameras</i> not seen in training.

Code is [here](https://github.com/gerlis22/CameraTrap).

(Disclosure: I'm an author on this paper.)


<br/>**Procko M, Winder SG, Wood SA, Sevigny M, Collins DG, Alves M, Prugh LR.  Quantifying impacts of recreation on elk (Cervus canadensis) using novel modeling approaches.  2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Paper appears not to have been published yet, so I'm basing this summary on the [data](https://zenodo.org/records/10766259) description.

Generate an elk habitat suitability model in Western Washington, to identify areas for camera trap deployment.  Used MD for coarse categorization, WildCo-Faceblur for face blurring, and Timelapse for manual classification of species and recreation categories.

Analysis code is [here](https://zenodo.org/records/10766259).


<br/>**Morris SA. Influence of Cross-Country Skiing and Off-leash Dogs on Wildlife Habitat Use in Lubrecht Experimental Forest.  University of Montana MS thesis, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

(Only the abstract is available as of the time I'm writing this, but for purposes of this page, that's enough.)

Used camera traps to study the impact of winter sports on deer, coyote, and foxes in Montana.  Found that WTD daily activity varied on weekends vs. weekdays, and coyotes and foxes become more active later at night during periods of high recreational use.

Used MDv5 for blank elimination.


<br/>**Alting BF, Pitcher BJ, Rees MW, Ferrer-Paris JR, Jordan NR. Population density and ranging behaviour of a generalist carnivore varies with human population. Ecology and Evolution. 2024 May;14(5):e11404.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to study the relationship between dingo ranges/density and human density.  Found "human population density to be a strong driver of dingo density (ranging from 0.025 to 0.433 dingoes/km2 across the natural-urban gradient), and to have a negative effect on dingo home range size."

Used MDv5 (the paper says MDv3, but I'm like 99% sure from both anecdotal communication and the threshold reported in the paper that it was MDv5) with a 15% confidence threshold to eliminate blanks (reduced 854k images to 160k images).


<br/>**Bassing SB, Ho C, Gardner B. Anthropogenic activities influence spatiotemporal patterns of predator-prey interactions. Global Ecology and Conservation. 2024 May 29:e03017.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to evaluate how cattle and human hunting activities influenced interactions among predators (black bear, bobcat, cougar, coyote, wolf) and prey (elk, moose, mule deer, wtd) in WA.  Found that mesopredators and deer were more likely to use areas with cattle activity, but cougars avoided cattle; predators and moose used areas with greater hunter activity. 

Used MDv5 to reduce blanks.


<br/>**Felker L, Koch M, Schmidt H, Gethöffer F, Gräber R, Keuling O, Siebert U. Analyse des möglichen Einflusses des Wolfes (Canis lupus) und Luchses (Lynx lynx) auf das Verhalten des Rehwildes (Capreolus capreolus) in Niedersachsen (Analysis of the potential influence of wolf (Canis lupus) and lynx (Lynx lynx) on the behaviour of roe deer (Capreolus capreolus) in Lower Saxony). Wildbiologische Forschungsberichte.:208.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to study interactions between predators and prey after relatively recent recolonization of wolves and lynx in Germany.

Used MD to remove non-animal images (removed \~200k of \~700k) before uploading to Agouti.


<br/>**Hopkins J, Santos-Elizondo GM, Villablanca F. Detecting and monitoring rodents using camera traps and machine learning versus live trapping for occupancy modeling. Frontiers in Ecology and Evolution. 2024 May 22;12:1359201.**

Compare downward-facing camera traps with live trapping for estimating rodent occupancy.  Find that "live trapping yielded biasedly low estimates of occupancy, required greater effort, and had a lower probability of detection".  I'll summarize the ML below, but overall it's not central to the thesis, it's primarily a comparison of invasive and non-invasive sampling.  Train/val split appears to be random (i.e., not location-based), but the ML results are ancillary here, the point is that camera traps are likely competitive with live trapping for occupancy estimation.  But, FWIW, they trained YOLOv5x on \~1200 images total, annotated in CVAT. 


<br/>**Shermeister B, Mor D, Levy O. Leveraging camera traps and artificial intelligence to explore thermoregulation behaviour. Journal of Animal Ecology. 2024.**

Oooh, it's fun when there's a paper that's neither about detection nor species classification.  Here they train a detector for agamas in images from an enclosure, then classify their thermoregulation behavior.  Trained Faster R-CNN on \~30k annotations generated in LabelImg.  Splitting is random.  Images are cropped according to the detector, and a ResNet-101 is trained to classify (a) whether the lizard is in sun or shade (so explicitly classifying something about the background microhabitat within the box) and (b) color (which is time-varying in this species).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/shermeister_2024_567.jpg" width="500">


<br/>**Yang Z, Tian Y, Zhang J. Adaptive image processing embedding to make the ecological tasks of deep learning more robust on camera traps images. Ecological Informatics. 2024 Jun 29:102705.**

Present a deep-learning-based image filtering approach to improve camera trap image quality, demonstrate that it improves classification accuracy.  Used \~12k images representing 13 species from NACTI.  Randomly split (i.e., did not split based on location or sequence).  Downsize to 256x256; jointly learn parameters of an image filtering model (e.g. gamma, contrast, tone) and YOLOv3.

![LILA](https://img.shields.io/badge/-LILA-4444aa)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/yang_adaptive_2024_1000.jpg" width="500">


<br/>**Tam J, Kay J. Comparing fine-grained and coarse-grained object detection for ecology. arXiv preprint arXiv:2407.00018. 2024 May 6.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare species-level classification with classifying higher-level categories.  Evaluated on 15k images from 15 classes in 30 cameras in New South Wales.  Used MDv5 to remove blanks and generate boxes.  They trained a fine-grained model with 14 classes, and a coarse-grained model with 9 classes, e.g creating a "non-native predator" class.  Trained YOLOv8 "small" (which I think is YOLOv8s).  Found that coarse-grained models perform better, and discuss strategies for deciding when to merge classes.


<br/>**Suessle V, Heurich M, Downs CT, Weinmann A, Hergenroether E. CNN Based Flank Predictor for Quadruped Animal Species. arXiv preprint arXiv:2406.13588. 2024 Jun 19.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Train a model to classify which side of the animal is visible in an image, to facilitate individual ID.  Use a dataset of 26k images from 50 species (not camera traps), to train; specifically used ARTW, Animal Pose Dataset, AP-10k, and Stanford Dogs.  Cropped images with MegaDetector, trained ResNet-50, MobileNetV2, and EfficientNetV2-S.  Validated on (1) leopards and bobcats from AP-10k (not camera traps) and (2) a private dataset of lynx in Germany (camera traps).  EfficientNetV2-S outperformed the other architectures.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/suessle_flank_2024_600.jpg" width="300">


<br/>**Park S, Cho M, Kim S, Choi J, Song W, Kim W, Song Y, Park H, Yoo J, Seo SB, Park C. Exploring the potential application of a custom deep learning model for camera trap analysis of local urban species. Landscape and Ecological Engineering. 2024 Jul 22:1-0.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Fine-tune Faster R-CNN on ResNet-101 with \~4k images of 18 species in South Korea.  Image split is random.

Compare against MDv5a run via AddaxAI (formerly EcoAssist), also compare to a COCO-trained EfficientDet D7.  found that MDv5a slightly outperformed the custom model, and both outperformed the generic COCO-trained model.

Images are available [here](https://figshare.com/s/3552bd60cffd3a850f48).


<br/>**Werner S, duBois Z, Hazard M, LaMana N. Efficient Highlighting of Visual Targets in Complex Natural Scenes. Proceedings of the Human Factors and Ergonomics Society Annual Meeting 2024 Sep 9 (p. 10711813241263830). Sage CA: Los Angeles, CA: SAGE Publications.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)

Compare different approaches to drawing a user's attention to a MegaDetector-identified animal in an image, specifically compare (1) boxes with varying degrees of padding and (2) blurring the image outside of the box.  Present iWildCam images to 57 participants.  Find that speed and accuracy of review are improved when boxes are padded, but the effect is only significant when the animal is subtle in the first place.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/werner_2024_1000.jpg" width="500">


<br/>**Velasco-Montero D, Fernández-Berni J, Carmona-Galán R, Sanglas A, Palomares F. Reliable and efficient integration of AI into camera traps for smart wildlife monitoring based on continual learning. Ecological Informatics. 2024 Sep 8:102815.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)

This paper addresses a number of problems related to edge AI systems for camera traps:

* They describe a Pi-based camera trap with edge inference capability.
* They train models for blank filtering and species identification, specifically training SqueezeNet on both a regional dataset from Spain and on Snapshot Serengeti.  Train/val split appears to be by image, not by location or sequence.
* They evaluate the generalizability of both of those models to a novel site in Spain.
* They evaluate the fine-tuning of both models based on a location-specific set of calibration images.
* They compare their model to a variety of public models - MDv4, DeepFaune, Willi, and Nourouzzadeh - finding that only DeepFaune exceeds their model in terms of F1.


<br/>**Zampetti A, Mirante D, Palencia P, Santini L. Towards an automated protocol for wildlife density estimation using camera traps. Methods in Ecology and Evolution. 2024 Dec;15(12):2276-88.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Assess progress toward automatic density estimation using AI tools (MegaDetector and Wildlife Insights).  Evaluate on \~30k images from 20 cameras in Italy with distance markers.  Ran MDv5a through AddaxAI (formerly EcoAssist), including RDE, and reviewed images in Timelapse.  Found that MDv5 has a precision of 0.98 at a recall of 0.9.  Evaluated WI species classification for three focal species: roe deer (recall=0.75), red badget (recall=0.56), and Eurasian badget (recall=0.15).  They find that despite errors in both detection and classification, distance-sampling-based density estimates are robust, and only slightly impacted by errors.


<br/>**Cermak V, Picek L, Adam L, Neumann L, Matas J. WildFusion: Individual Animal Identification with Calibrated Similarity Fusion. arXiv preprint arXiv:2408.12934. 2024 Aug 23.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Propose a novel ensembling method (WildFusion) for individual animal ID that combines embeddings from [MegaDescriptor](https://huggingface.co/BVRA/MegaDescriptor-L-384) and DINOv2, and local matching scores from a variety of similarity methods.  Find state-of-the-art performance on a 17 datasets representing a variety of taxa.  Find that the ensemble method significantly outperforms embeddings from MegaDescriptor or DINOv2 alone.

Datasets are published [here](https://github.com/WildlifeDatasets/wildlife-datasets), code [here](https://github.com/WildlifeDatasets/wildlife-tools).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/cermak-individual-id-2024_1000.jpg" width="500">


<br/>**Schneider D, Lindner K, Vogelbacher M, Bellafkir H, Farwig N, Freisleben B. Recognition of European mammals and birds in camera trap images using deep neural networks. IET Computer Vision. 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)

Compare a variety of architectures for species classification on mammals and birds in camera trap images from Germany and Poland.

Use MDv5a for detection; classify within boxes (after resizing to 224x224).  Train models for 25 mammal species and 63 bird species.  In addition to training species-only models, for some architectures, they train an additional model with output heads for each taxonomic level.  Train on existing dataset from Germany (distinct from the val data), bird data from NABirds and Kaggle, and other camera trap data from a variety of LILA datasets.  Backfill some species from eMammal, iNat, and the Web.  Have a total of 1.2M boxes.  Split into train/val randomly (i.e., not based on location), although in this case it doesn't really matter since they are evaluating on new data.  Find that among the architectures they compare, ConvNeXt models perform best on the test data.

Code is available [here](https://github.com/umr-ds/Mammal-Bird-Camera-Trap-Recognition).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/schneider-2024_1000.jpg" width="500">


<br/>**McIntire SE. Woody Plant Expansion Drives Habitat Use in a Predator Community and Increases Rates of Nest Predation for an At-Risk Species (Master's thesis, University of Idaho). 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the relationship between landscape changes (particularly conifer removal) and predator-prey dynamics (particularly wrt sage-grouse) in Idaho, using \~80 camera traps.  Found a positive association between conifer (particularly juniper) presence and habitat use by mesopredators.

Used MDv5a for blank removal, reviewed images in Timelapse.


<br/>**Neave G, Murphy BP, Rangers T, Andersen AN, Davies HF. The intact and the imperilled: contrasting mammal population trajectories between two large adjacent islands. Wildlife Research. 2024 Aug 8;51(8).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate native mammal populations with camera traps and live trapping on two islands with different densities of feral cats; find that the island with higher cat densities (Melville island) is experiencing a sharper decline in native mammal population than an island (Bathurst) with lower cat densities.

Deployed camera traps on both islands, processed with MDv4 (to eliminate blanks) and Timelapse.


<br/>**Wang Y, Wang J, Shang Y. New Methods for Animal Detection in Camera Trap Image Sequences. In2024 IEEE Intelligent Mobile Computing (MobileCloud) 2024 Jul 15 (pp. 32-37). IEEE.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)

Present two strategies for improving counting performance (beyond just counting MD boxes) using sequence information:

1. Use [PWC-Net](https://github.com/NVlabs/PWC-Net) to compute optical flow, and assume that MD boxes containing no optical flow are more likely to be false positives, so they use a higher confidence threshold for those boxes.
2. Use median subtraction and smoothing to identify potential MD false negatives

Evaluate on a 13k image subset of iWildCam, and an 11k image non-public dataset from Missouri.  Demonstrate reduced counting error when combining MD with their heuristics.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wang-2024-flow_1000.jpg" width="500">


<br/>**Serra A. An Investigation of Nocturnal Activity in American Pikas (Ochotona princeps) Using Camera Traps Along a Temperature Gradient.  Honors thesis, University of Colorado, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Collected data from camera traps facing pika haypiles over two years at eight sites in Colorado.  Used MD to eliminate blanks, with a 50% confidence threshold (hopefully that was MDv4, that's a very high threshold for MDv5, especially given the small size of the focal species).  Reviewed images in Timelapse.  Found that "pika activity, both during daytime and nighttime were inversely related with mean daytime temperatures across the temperature/elevation gradient".

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/serra-pikas-2024_907.jpg" width="500">


<br/>**Mustafić S, Dachs D, Prüller R, Schöggl F, Perko R. Improving Wildlife Management with AI: Species Detection and Classification from Camera Trap Data.  CamTrapAI workshop, 2024.**

Experimented on a dataset of 25,000 bounding boxes on wildlife in Austria, as part of the [Pentamap](https://pentamap.com/) [DeerAI](https://projekte.ffg.at/projekt/4352932) program.  Split train/val/test by image (not by location), though they acknowledged the limitations of this approach.  Compared multi-class detection (landing on [YOLOR](https://github.com/WongKinYiu/yolor)) with a two-stage approach (with a custom detector, IIUC also YOLOR, and EfficientNet-B7).  Did not find massive differences between the approaches, concluded they were data-limited.


<br/>**Hamann F, Ghosh S, Martinez IJ, Hart T, Kacelnik A, Gallego G. Fourier-based Action Recognition for Wildlife Behavior Quantification with Event Cameras. arXiv preprint arXiv:2410.06698. 2024 Oct 9.**

Not <i>exactly</i> about camera traps, but close enough.  They work with images of penguin nests from a [DAVIS 346 event camera](https://inivation.com/wp-content/uploads/2019/08/DAVIS346.pdf), a 346x260 sensor that records per-pixel changes in brightness (i.e., it doesn't capture whole frames).  Nests are annotated to define ROIs, and the task is classification of 10ms windows into the "ecstatic display" behavior and the background class.  Build energy band classifiers, a 2D CNN (ResNet-18), and two NN-based classifiers (which use FFT features).  Find that ResNet-18 has the highest F1, but possibly more accuracy per cycle with the energy-based classifiers.


<br/>**Schillé L, Plat N, Barbaro L, Jactel H, Raspail F, Rivoal JB, Castagneyrol B, Mrazova A. Camera traps unable to determine whether plasticine models of caterpillars reliably measure bird predation. bioRxiv. 2024 Oct 3:2024-10.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to observe bird predation events (on caterpillars), primarily to assess whether this can complement and/or replace the use of artificial prey and/or dead prey as a survey tool.  Found that "camera trap analyses
revealed that birds respond similarly to plasticine models and dead caterpillars, suggesting no advantage in using dead prey for assessing avian predation", but also that "the results of posterior identification of predation marks showed contradictory results, making the interpretation of the results ambiguous".  I.e., visually assessing predation in camera trap images is hard.

Installed two cameras on the trunks of 12 oak trees in France, collected data for two weeks.  Used AddaxAI (formerly EcoAssist) to run MD, used a confidence threshold of 0.01; at that threshold, MD found animals in 37.5k out of 148k images.  Most of the paper is not about detecting birds, it's about detecting evidence of predation in images.

Originally published with the title "Accuracy in bird predation assessment: Camera traps testing the efficacy of plasticine caterpillars as prey models".

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/schille-2024-birds_1000.jpg" width="500">


<br/>**Alipio C, McCullah-Boozer MR, Gaete CL, Hall LK. Spatiotemporal partitioning between the endangered San Joaquin kit fox and a novel mesocarnivore community in the urban environment as revealed by camera traps. Global Ecology and Conservation. 2024 Sep 10:e03184.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"We used camera traps with scent lures at high school and college campuses across the southern San Joaquin Valley to monitor the visitation patterns of urban mesocarnivores from 2020 to 2022."  Found that "Kit foxes exhibited low spatial overlap ... with Virginia opossums ... and high spatial overlap ... with domestic cats ..., domestic dogs ..., northern raccoons ..., and striped skunks .... Kit foxes exhibited low to moderate levels of temporal overlap with other species...".

Used MDv5 to remove non-animal images.


<br/>**Jasim E. Wildlife Animal Detection and Classification Using Deep Learning Models (Master's thesis, NTNU).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Trained custom classifiers on MDv5 crops on Missouri Camera Traps.  Used AddaxAI (formerly EcoAssist) to run MDv5, left with \~15k crops.  Resized crops to 128x128, did a random (non-location-based) 80/20 split, trained a variety of classifiers.  Got the best performance from ConvNeXT.  Did not find huge variability in mAP, and the difference between mAP on COCO (30%-35%) and mAP on camera traps (\~80%) was much larger than the differences among architectures.


<br/>**Kilima FG. Performance comparison of object detectors in detecting wildlife animals in camera-trap images vis-à-vis their performance on MS COCO. Computational Ecology and Software. 2024 Mar 1;14(1):30.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Compared Faster-RCNN and SSD with a variety of backbones on an 11k image subset of Snapshot Serengeti, and on COCO.  Complemented Snapshot Serengeti with &lt;500 images from the Serengeti Biodiversity Program.


<br/>**Rastikerdar MM, Huang J, Guan H, Ganesan D. In-Situ Fine-Tuning of Wildlife Models in IoT-Enabled Camera Traps for Efficient Adaptation. arXiv preprint arXiv:2409.07796. 2024 Sep 12.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They propose a framework ("WildFit") for re-training embedded models using on-device copy-and-paste augmentation, i.e. copying known animal appearances onto new backgrounds when there is background shift (e.g. due to seasonal variation).  They refer to this as "drift-aware fine-tuning", they demonstrate that performance exceeds other domain adaptation approaches.

They use MegaDetector v5 and SAM offline to generate instance masks on animals, then paste these into new images for online re-training using sensible heuristics that preserve (a) box locations, (b) group configurations, and (c) diurnal variation.

Use data from Snapshot Serengeti and Snapshot Enonkishu.


<br/>**Mesnage C, Corbett A, Curry J, Rowlands S, Dutta A, Everson R, Simmons B. Copy-paste augmentation improves automatic species identification in camera trap images.  EcoEvoRxiv, 2024.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Use copy-paste augmentation to fine-tune models on novel backgrounds.  Work with Snapshot Serengeti data (specifically the subset with ground truth bounding boxes), use a location-based split (huzzah).  Also caught the issue about quirky Snapshot Serengeti bounding boxes: "Another issue with the dataset is that images from some locations have been rescaled, while their bounding boxes have not; images from these locations were removed."  Sorry about that! 

Use [U-2-Net](https://github.com/xuebinqin/U-2-Net) to segment foregrounds from the boxes, and splat them onto novel backgrounds, then train YOLOv5 (doesn't specify which YOLOv5).  Found a boost when using synthetic images to train for new locations.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/mesnage-2024-copy-paste_916.jpg" width="500">


<br/>**Tam J, Kay J. Comparing fine-grained and coarse-grained object detection for ecology. arXiv preprint arXiv:2407.00018. 2024 May 6.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assess the costs/benefits of merging similar classes when training detectors.  Used \~6k images with 14 classes from 30 cameras in Australia.  Used all MDv5 boxes with confidence >= 0.9 to train a multi-class YOLOv8s.  Used a temporal train/val split.  Compared two models: a "fine-grained" 14-class model, and a "coarse-grained" 9-class model, where, e.g., cats and foxes were grouped together.  Found somewhat better mAP from the coarse-grained model.


<br/>**Balasubramaniam S. Optimized Classification in Camera Trap Images: An Approach with Smart Camera Traps, Machine Learning, and Human Inference.  Master's thesis, The Ohio State University, 2024.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Explore the training of classifiers on both whole images and MD crops, using Snapshot Serengeti, Caltech Camera Traps, ENA-24, and Ohio Small Animals.

They include a small evaluation of MD (on \~4.5k images), found somewhat low recall, but almost 100% precision, and the confidence threshold isn't specified, so this looks more like a decision to lean toward precision than a formal evaluation.

Independent of that evaluation, they compared whole-image classification to classifying MD crops, landed on the latter.  Train/val split is not location-based, but they find \~89% accuracy on 45 species, and estimate an overall accuracy of 95% at a review load of 11% (i.e., if you want 95% accuracy, you could discard 89% of images).


<br/>**Hernández Celis AA. MACAW: Multimodal artificial intelligence for conservation of amazon wildlife.  Master's thesis, Fundación Universitaria de Ciencias de la Salud, 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Describe a two-stage classification approach based on MDv5 + ResNet-50.  Evaluate on \~101k images (\~43k blank) on a rainforest dataset from Colombia, and on a binary dataset of \~491k opossum videos (opossum/other) (no blanks).  Train/val split mechanics are not specified, random split is implied.  They achieve 86% and 98% accuracy on the two datasets, respectively.  Independent of the classifier, found that MDv5 showed a precision of 81.9% @ 90% recall.


<br/>**Ireland M. Captive trials of a potential predator exclusion device for kea (Nestor notabilis) burrows and analysis of burrow monitoring footage.  Doctoral dissertation, Open Access Te Herenga Waka-Victoria University of Wellington, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

The primary goal of this work is to assess a physical device that excludes predators from kea burrows; they use camera traps to monitor kea and predator activity around burrows (both in captivity, using the proposed device, and in the wild.  They worked with \~1.6M images from NZ DOC and the Kea Conservation Trust, used MDv5 + the NZ DOC classifier.  The NZ DOC model is not open-source AFAIK, but supporting scripts for this work are [here](https://github.com/MatthewDIreland/Kea-MSc).

Primary findings are that (1) burrow protection devices need more work and (2) predation (particularly of eggs) is still a major issue at wild kea burrows, with predation as the primary cause of low fledging rates.


<br/>**Vyskočil J, Picek L. Towards Zero-Shot Camera Trap Image Categorization. arXiv preprint arXiv:2410.12769. 2024 Oct 16.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare a few classification architectures, under the following conditions:

* Whole-image classification
* Classifying MD crops
* Classifying MD crops, unless there are no detections, in which case, whole-image classification
* Classifying MD crops passed through SAM, unless there are no detections, in which case, whole-image classification

Evaluate on CCT, WCT, and a private dataset from Europe, using both cis- and trans-location validation.  On whole images, find that CNNs slightly outperform transformers for cis-validation, but transformers significantly outperform CNNs for trans-validation.  Find that cropping increases top-1 accuracy by ~10%, and applying SAM hurts.  Trans-validation accuracy is lower than cis-validation accuracy with or without cropping, but the falloff is more severe without cropping (30% vs. 15%).  They show an overall accuracy benefit of ~20% (!!!) from passing "empty" images according to MD into a second classifier, but they don't specify their threshold.  That huge gap suggests a high threshold.

Also evaluate zero-shot classification using LLMs.  Specifically, they evaluate two approaches: (1) ask [BLIP](https://github.com/salesforce/BLIP) to caption images, then filter the output with ChatGPT, and (@) use DINOv2 or [BioCLIP](https://imageomics.github.io/bioclip/) to generate embeddings, and use [FAISS](https://github.com/facebookresearch/faiss) to classify in that embedding space via similarity search (after populating an embedding DB) (so this part is not exactly zero-shot learning, but it's also not a fully-supervised model, so it's easy to, e.g., add new classes).  In both cases, they use MD crops.  For this part they evaluate on CCT and their European dataset, and also on Snapshot Safari ENO, KGA, and KRU.

They find that DINOv2 competes well with fully-supervised models.  BioCLIP did not work as well.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/vyskocil-zeroshot-2024_871.jpg" width="500">


<br/>**Watkins J. Evaluating Risk to Koalas from Wild Canids in Southeast Queensland Using Remote Sensing and Machine Learning.  Doctoral dissertation, Queensland University of Technology. 2024.**

Trained a custom YOLOv5m model on 187k total images from three sites Australia (67.5k non-empty).  Annotated boxes in 19 classes (including "person" and "vehicle") with LabelImg.  Splitting was random.  Got an F1 of 0.873.  Found significant performance falloff when testing in a different nature reserve.

Also conducted a separate analysis (on manually-labeled data) to assess the risk that wild canids pose to koalas; found that there is no permanent presence of wild dogs in the area, the their risk is small compared to the risk posed by foxes, even though koalas are not typically preferred prey for foxes.


<br/>**Huebner SE, Palmer MS, Packer C. Human Supervision is Key to Achieving Accurate AI-assisted Wildlife Identifications in Camera Trap Images. Citizen Science: Theory and Practice. 2024 Dec 9;9(1).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Describe a hybrid pipeline for analyzing Snapshot Safari data, in which AI provides a first pass, but humans get the final say.  Evaluate on ~6000 "gold standard" captures from Snapshot Serengeti, containing 44 species.  Evaluate their pipeline using the [Willi et al. models](https://github.com/marco-willi/camera-trap-classifier) from 2019, trained mostly on Snapshot Serengeti data with a random split.  They trained separate classifiers for blank/non-blank and species.  Use a complex set of rules to decide how many human reviewers (non-expert volunteers) need to review each image (e.g. most species required 15 votes to reach consensus, but if the model is 80% confident that a wildebeest/zebra/impala is present, only five confirming votes are required to declare consensus).

In general found that the pipeline achieved high accuracy overall, despite AI performing poorly on rare species.  In one corner case, the hybrid error was higher than the AI error, because humans tend to mislabel aardwolves as striped hyena.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/huebner-2024_1000.jpg" width="500">


<br/>**Tjaden-McClement KG. Understanding drivers of caribou decline and feral horse dynamics in the Chilcotin Plateau of British Columbia. MS dissertation, University of British Columbia, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to investigate (1) the role of disturbance-mediated apparent competition between caribou and wolves and (2) the impacts of feral horses on native ungulates.  Found mixed support for apparent competition, and no clear relationship between feral horses and mule deer or moose.

Used MDv5 to accelerate review of blanks/humans/vehicles, "but still reviewed all images to ensure they had not been misidentified".  I.e., it sounds like they used MD the way other users use MegaClassifier (sorting for faster review).


<br/>**Schmidt G. Multi-scale approaches to wildlife ecology and conservation in arid environments. Doctoral dissertation, San Diego State University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Explores the impact of urbanization in San Diego County on bobcat ranges, using camera traps.  Used Wild-ID to accelerate individual ID of bobcats.


<br/>**Wrazej MC. The impacts of recreation on mountain goats in Banff and Yoho national parks.  MS dissertation, University of British Columbia, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Just like the title says: investigates the impacts of recreation on mountain goats, using camera traps.  Found evidence that recreation activity has a negative effect on goat space use, and that goats in high human use areas are more stressed.  Used MegaDetector and [WildCo-Faceblur](https://github.com/WildCoLab/WildCo_Face_Blur) for image review.  Unspecified whether MD was used to eliminate blanks, or only to blur humans.


<br/>**Harbo V. Human Recreation in Protected Areas Impacts Spatial Dynamics and Risk-Resource Trade-Offs Among a Wildlife Community. MS dissertation, University of Victoria, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assesses the impact of human recreation on (a) cougar risk-resource tradeoffs and (b) land use by large mammals.  Found that all species avoided public access sites, and that cougars avoid human presence.

Reviewed images in Timelapse, used MegaDetector to blur human images.  Unspecified whether MD was used to eliminate blanks, or only to blur humans.


<br/>**Palencia P, Barroso P. Disentangling ground-nest predation rates through an artificial nests experiment in an area with western capercaillie (Tetrao urogallus) presence: martens are the key. European Journal of Wildlife Research. 2024 Oct;70(5):87.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used camera traps to investigate predator behavior at artificial capercaillie (a type of grouse... don't feel bad, I didn't know that either) nests in the Pyrenees.  Found that martens had higher predation rates than foxes, despite being less abundant.

Collected a total of ~185k camera trap images.  Eliminated blank images with MegaDetector, reviewed images in TrapTagger.


<br/>**Keller AL. Using predictors of public reporting and reducing attractant accessibility can support proactive management of human conflict with urban coyotes. MS dissertation, University of Alberta, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigated (1) public tendencies to report benign vs. conflict-prone coyote interactions in Edmonton, and (2) whether seed hoops on bird feeders (that minimize seed spillage) impact the presence of coyote and their prey in residential yards.  Found that seed hoops did not significantly impact coyote/prey detection near feeders, and that coyotes most frequently visited feeders near the edges of green spaces.

Reviewed ~4.3k trap-nights of images in WildTrax, using MD to limit review to animal images.


<br/>**Granados A, McDonald Z, McPherson K, Stoner D. Unraveling the impact of dog-friendly spaces on urban–wildland pumas and other wildlife. Wildlife Biology. 2024 Aug:e01290.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigated the influence of domestic dogs on wildlife (puma, bobcat, coyote, mule deer) using 101 camera traps in the SF Bay Area and community science data about puma sightings.  Found evidence that bobcats and puma avoid areas with dogs, coyotes likely don't, and mule deer may select for areas with dogs.

Reviewed images in WildePod, which uses MegaDetector for empty/animal/person/vehicle separation.


<br/>**Hogue KA. Land Guardians and Linear Corridors: Weaving Knowledge and Prioritizing Indigenous Values in Grey Wolf (Zhòh, Canis lupus) Research in the North Boreal.  MS dissertation, University of Guelph, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigated the use of linear corridors by wolves in boreal forest; found that wolves use corridors significantly more than surrounding areas.  Deployed 72 cameras, report a 90% blank rate.  

Ran MD via AddaxAI (formerly EcoAssist), used MegaDetector at a confidence of 70% to eliminate blanks (that is a scary high confidence threshold!).  Reviewed images in Timelapse, including reviewing a random sample of 10,000 of the blanks.  They provide a super-detailed description of their workflow, including everything they did in Timelapse.  


<br/>**Parsons MA. Ecological Interactions of Cougars, Deer, And Wild Pigs in the Central Coast Range, California.  PhD thesis, Utah State University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigated the impact of feral pigs on predator-prey interactions in California.  Found that pigs scavenge cougar kills, but did not impact kill rates; also found that pigs overlap with deer in time-space use, but did not find any negative impact of pigs on deer fitness.

Used MegaDetector to eliminate non-animal images, with a 70% confidence threshold (MD version unspecified).  Reviewed images in Timelapse.  Evaluated MD performance on a pilot dataset of 25k images, found 98% recall at an 80% threshold, and found that "most of the miss-classified photos in the pilot dataset were animals entering or leaving the frame".


<br/>**Homoláč D. Spatio-temporal activity of African ungulates at water sources in Mogalakwena River Reserve, South Africa.  Undergrad thesis, Charles University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assessed activity patterns of ungulates in a reserve in South Africa.  Found a shift toward evening hours during higher temperatures for small ungulates (<100kg), but not for large ungulates.  Large ungulate activity is more significantly influenced by the presence of juveniles.  Collected data from 20 camera traps.  Used TrapTagger for image review, using MD (version not specified here, but TrapTagger uses MDv5b AFAIK) to eliminate blanks, and reports that "I performed all manual work with the camera trap photos using TrapTagger on photos containing only the study species, which was allowed by the software".  (This is a strong use of the species classification in TrapTagger, which can also be used just for species grouping.)


<br/>**Taraporevala NF. Citizen Science Project on Urban Canids Provides Different Results From Camera Traps but Generates Interest and Revenue.  MS thesis, Utah State University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare citizen science (via a [custom portal](https://ksoutdoors.com/Wildlife-Habitats/Wildlife-Sightings/Wichita-Urban-Coyote-and-Fox-Project)) to camera traps for studying coyotes and red foxes in Wichita.  Found that both species were most likely to be reported by citizens during crepuscular periods, but most likely to be detected by cameras at night.

Processed images from 67 cameras with MDv5 to eliminate non-animal images (threshold 0.2), reviewed images in Timelapse. 


<br/>**Verschueren S. Strengthening cheetah population monitoring for biodiversity conservation.  Doctoral dissertation, University of Antwerp, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Broad study of monitoring methods (some image-related, some not) for cheetahs, and associated conservation opportunities.

Deployed eight camera traps in one study, 35 in another.  Reviewed images in TrapTagger, using MD to eliminate blanks.  Also used HotSpotter within the African Carnivore Wildbook for individual cheetah ID.


<br/>**Stift AM. Sagebrush Steppe Wildlife in a Working Landscape: Habitat Use, Abundance, and Detection.  MS thesis, Washington State University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluated the impact of the [Conservation Reserve Program](https://www.fsa.usda.gov/resources/programs/conservation-reserve-program) (CRP) on biodiversity in Eastern Washington.  "We compared wildlife communities across the mosaic of sagebrush steppe, CRP, and row-crop agriculture within east-central Washington using camera trap and bird point count surveys at 89 sites ... and [we found] the highest number of species ... in sagebrush steppe, followed by CRP, conventional agriculture, then no-till agriculture. For several species, frequency of use and relative abundance were statistically equal or even higher in CRP sites than in sagebrush steppe sites, highlighting the effectiveness of CRP as a conservation initiative."  Used MegaDetector for blank elimination.


<br/>**Harrity EJ, Traphagen M, Bethel M, Facka AN, Dax M, Burns E. USA-Mexico border wall impedes wildlife movement. Frontiers in Ecology and Evolution. 2024 Nov 21;12:1487911.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Used 36 camera traps (9420 wildlife events) to monitor wildlife behavior at the US/Mexico border in Arizona and Sonora, which includes three types of potential crossings: (1) interstitial spaces (literally the space between fence posts), (2) vehicle barriers (which allow pedestrians to pass), and (3) small wildlife passages.  Found that all focal species could cross at vehicle barriers; small wildlife passages allowed some species to cross (badger, peccary, coyote, mountain lion), but that those small passages are only sparsely present (13 passages along 130km of border wall), and bear, deer, and wild turkey failed to cross.  Used video rather than stills, because they wanted to evaluate animal movement across the border wall.  Found that all focal species could pass through vehicle barriers.

Used MD for blank elimination; this is not discussed directly in the paper, but is mentioned in the acknowledgments and in private communication.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/harrity-2024_615.jpg" width="500">


<br/>**Hickling GJ, Day TD. Brushtail possums (Trichosurus vulpecula) dominate dama wallabies (Notamacropus eugenii) and Bennett’s wallabies (Notamacropus rufogriseus) at bait feeders: implications for invasive species management. Wildlife Research. 2024 Aug 8;51(8).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigate whether (native) possum interference can mess with bait stations set to eradicate (invasive) wallabies in NZ.  Found that "possums may empty feeders of bait before visiting wallabies have an opportunity to feed".  Used MDv5 to eliminate blank images.


<br/>**Elihu AJ, Ortiz JL. Concrete Jungle to Urban Oasis: Scale, Greenspace Size and Patchiness Influence Wildlife in Cities of Eastern Los Angeles County, California.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used 26 camera traps in LA county to evaluate species richness in urban green spaces.  Found that over large scales, high herbaceous cover positively influences species richness; at smaller scales, high woody cover positively influences species richness.

Used AddaxAI (formerly EcoAssist) to run MDv5 to eliminate non-animal images.


<br/>**Hedges BA, Beasley-Hall PG, Berry TE, Dawkins KL, Austin AD, Weinstein P, Guzik MT. Environmental DNA and wildlife camera traps uncover complementary vertebrate visitation patterns at freshwater granite rock-holes. bioRxiv. 2024:2024-10.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compared eDNA and camera traps for assessing vertebrates at freshwater sites in an arid Australian landscape.  Found that the results were complementary: eDNA detected 19 species, and "camera traps detected 32 species, and was much more successful at detecting bird visitation than eDNA".  But eDNA requires shorter deployments, and can shed light on the overlap between communities that is not possible from camera trap data.

Used MD to eliminate blanks, via [MegaDetector-GUI](https://github.com/petargyurov/megadetector-gui).


<br/>**Cardona LM, Brook BW, Aandahl Z, Buettel JC. Survival analysis of wildlife cameras exposed to theft. EcoEvoRXiv, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assessed the factors impacting camera trap theft, over 564 sites and >300k camera-days (112 total thefts).  Found that road sites with low traffic and greater distance from the nearest town positively correlated with theft; human foot traffic did not.  

Used MD to restrict their analysis to human/vehicle images.


<br/>**Silva-Rodríguez EA, Cortés EI, Álvarez X, Cabeza D, Cáceres B, Cariñanos A, Crego RD, Cisternas G, Fernández R, Godoy C, González J. A camera-trap assessment of the native and invasive mammals present in protected areas of Magallanes, Chilean Patagonia. Gayana (Concepción). 2024 Jun;88(1):27-43.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Establish baseline detection rates for camera traps using various placement strategies in Chilean Patagonia. 

For some sites, images were reviewed without AI; for sites in one park, they used MegaDetector for blank elimination and Timelapse for image review.


<br/>**Shreshtha S, Dutta B, Dosi M, Vatsa M, Singh R, Anand S, Sarkar S, Parihar SM. BirdCollect: A Comprehensive Benchmark for Analyzing Dense Bird Flock Attributes. In Proceedings of the AAAI Conference on Artificial Intelligence 2024 Mar 24 (Vol. 38, No. 20, pp. 21879-21887).**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This paper isn't exactly about camera traps; they analyze DSLR images of dense bird flocks.  But it's close, and it uses MD, so, close enough.  The main contribution is a [dataset](https://iab-rubric.org/resources/wildlife-dataset/birdcollect) of 2500 point-annotated images, along with benchmarks for counting, segmentation, species classification, and density estimation.  Used MD to crop birds for the species classification benchmark.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/birdcollect_778.jpg" width="500">


<br/>**Eriksson M. From Pixels to Predators: Wildlife Monitoring with Machine Learning. MS Thesis, Linköping University, 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluated multiclass detection architectures using a database of ~15k images from a NINA database in five species (bear, wolverine, lynx, wolf, fox).  Train/val split was random.  Compared YOLOv5, YOLOv8, YOLOv9, and Faster R-CNN.  IIUC their YOLOv5 model was a set of fine-tuned MD models (for day/night/both), but they trained at 640px, with the initial layers frozen.  I'm not sure how that works given the change in input size.  Found mAP50 values in the 95% range for all models, but that's likely a consequence of the random splitting.


<br/>**Labadie M, Do Linh San E, Morand S, Caron A, Niama FR, Nguilili GF, Tobi NK, De Nys HM, Bourgarel M. Video of rusty-spotted genets consuming bats and other prey: Behaviors observed and eco-epidemiological considerations. Ecosphere. 2024 Nov;15(11):e70011.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Document predation of rusty-spotted genets on bats in a cave in the Republic of Congo; this is not a phenomenon that was previously captured on video.  Used MD to filter for animal videos.


<br/>**Thuiller W, Saillard A, Abdulhak S, Augé V, Birck C, Bonet R, Choler P, Delestrade A, Kunstler G, Leccia MF, Lienard B. ORCHAMP: an observation network for monitoring biodiversity and ecosystem functioning across space and time in mountainous regions. Comptes Rendus. Biologies. 2024;347(G1):223-47.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe a multimodal program (ORCHAMP) for monitoring bidiversity in the French Alps and Pyrenees.  Monitoring includes climate and soil data, visual observation of flora, etc.; it also includes a camera trap component (69 sites during the period described here).  Use MDv5 (threshold 0.5) to filter and crop animals; classify with the DeepFaune classifier.


<br/>**Verschueren S, Hofmann T, Kakove M, Bauer H, Cristescu B, Marker L. High carnivore richness despite human pressure and prey depletion in the south-west of the Kavango–Zambezi Transfrontier Conservation Area. Oryx. 2024:1-9.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigate the relationship between carnivore richness and (1) human land use and (2) prey richness in KAZA.  Found that carnivore occurrence increased with increasing distance from the main village and increasing proximity to a conservation area, and increased with local prey richness.  Used 35 camera traps.  Used TrapTagger for image review, and MD to eliminate blanks.


<br/>**Palencia P, Barroso P. How many sequences should I track when applying the random encounter model to camera trap data?. Journal of Zoology. 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Explore the relationship between number of events (sequences) tracked per species and density estimates using the random encounter model; find that with ~100 sequences, you get around the same density estimates that you do for larger numbers of sequences, but smaller numbers hurt estimates.  Evaluate data from 28 cameras in the Spanish Pyrenees.

Used MD to eliminate blanks, reviewed images in TrapTagger.  Cameras are calibrated with a calibration pole so they can extract animal positions with [AnimalTracker](https://github.com/lauraVzarco/animaltracker) and [CTtracking](https://github.com/MarcusRowcliffe/CTtracking).

REM code used in this paper is [here](https://github.com/PabloPalencia/CameraTrappingAnalysis/tree/main/REM).


<br/>**Verschueren S, Hofmann T, Schmidt-Küntzel A, Kakove M, Munyandi B, Bauer H, Balkenhol N, Leirs H, Neumann S, Cristescu B, Marker L. Combining detection dogs and camera traps improves minimally-invasive population monitoring for the cheetah, an elusive and rare large carnivore. Ecological Solutions and Evidence. 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Demonstrate that using detection dogs to identify cheetah marking sites to place camera traps results in more effective detection of cheetahs with camera traps (compared to not using detection dogs to select sites).  Used TrapTagger for image review, with MD for blank elimination.


<br/>**Tøn A, Ahmed A, Imran AS, Ullah M, Azad RM. Metadata augmented deep neural networks for wild animal classification. Ecological Informatics. 2024 Nov 1;83:102805.**

Explore the integration of metadata (temperature, datetime, etc.) directly into a ResNet50 classifier for species classification, on a dataset of O(100k) images from NINA.  Find a small benefit for most classes.  


<br/>**Jack AR. Examining Covariates Influencing the Spread of Chronic Wasting Disease Among White-Tailed Deer. Master's thesis, University of Minnesota, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Used 100 cameras (in WI, MN, and PA) to explore the interactions between wildlife and farmed deer in the context of chronic wasting disease (CWD) transmission risk, and evaluate the role that weather plays in the spread of CWD.  Found fewer interactions between wildlife and farmed deer than they expected, suggesting a more nuanced picture for CWD transmission.

I can't actually see the whole document, but the preview includes the acknowledgments section, which says "I would especially like to thank David Wolfson for pointing me toward MegaDetector. This one tool saved my field assistant and I countless hours of sorting through empty images.".  So, it appears MD was used for blank image elimination.


<br/>**Botet Rodriguez JA. Nest site selection and predator impacts on the reproductive success of three endangered waterbirds in Hawaii.  MS dissertation, University of Hawaii at Manoa, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Investigated the impact of mammalian and avian predators on reproductive success of three Hawaiian waterbirds; found that mammals (particularly mongoose) had the highest impact on all three species.  Used both visual inspection and camera traps.  Used MD (unspecified version, threshold 0.5) to discard non-animal images; reviewed images in Timelapse.  Reviewed a subset (>1M) above-threshold images to verify that they contained animals, and a subset (100k) below-threshold images to verify that they didn't contain animals.  I couldn't find the total number of images, but if 1.1M is the subset they reviewed for accuracy, this must have been a very large dataset!

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/botet-2024_910.jpg" width="500">


<br/>**Speiser J. Methods for Optimizing Detection and Evaluating Habitat Use of North American River Otters in South Dakota.  MS thesis, South Dakota State University, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Explore the detectibility of river otters in different camera trap scenarios (specifically time vs. motion triggering); find that time triggering increases detection by 300% compared to motion triggering.  Also model otter occupancy against site-specific factors and land cover types.  

Collected >4M images from 71 sites.  Used MDv5 (threshold 0.2) to eliminate blanks, reviewed images in Timelapse.  Since MD doesn't work super-well on otters in these environments, whenever an otter was found at a site, they reviewed all images (regardless of MD output) at any sites with at least one known otter detection.


<br/>**Kaltenbach TL. Smart wildlife monitoring: evaluating a camera trap enabled with artificial intelligence.  Doctoral dissertation, Montana State University-Bozeman, College of Agriculture, 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compared an AI-enabled Grizzly Systems camera trap to traditional (non-AI-enabled, but cell-connected) camera traps) in Montana.  Found that the AI-enabled camera trap likely missed a bunch of detections, but overall this was a successful POC test with successful transmission from both types of device.  

The AI-enabled system used MDv5a on the server side, sending notifications for images above an animal confidence of 0.2.


<br/>**Wang L, Wang S, Deng C, Zhu H, Tian Y, Zhang J. DeLoCo: Decoupled location context-guided framework for wildlife species classification using camera trap images. Ecological Informatics. 2024 Dec 19:102949.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Present a method ("DeLoCo") for explicitly encoding location (i.e., camera background) into species classification.  Evaluate on iWildCam and "TerraInc" (referring to the splits proposed by Beery et al 2018).  Evaluate their location-encoding approach with three backbones (ResNet50, ConvNeXt-Tiny, SwinV2-Tiny).  Find the best F1 from ConvNeXt-Tiny, and an F1 boost of ~2% using their approach.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wang-deloco-2024.jpg" width="500">


<br/>**Stewart PS, Hill RA, Oduor AM, Stephens PA, Whittingham MJ, Dawson W. Contrasting impacts of invasive Opuntia cacti on mammal habitat use. bioRxiv. 2024:2024-12.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Use 27 camera traps to assess the impact of invasive cacti on twelve mammal species in Kenya.  Found that cacti were positively correlated with baboon and elephant activity (both eat the fruit from this cactus).  Used MDv4.1 to discard images of humans and vehicles (threshold 0.1) prior to upload to Zooniverse.  Also used MD animal confidence, but I couldn't quite follow the logic.  I think the gist of it was that they didn't upload very low-confidence images.


<br/>**Santamaria JD, Isaza C, Giraldo JH. CATALOG: A Camera Trap Language-guided Contrastive Learning Model. In2025 IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2025 Feb 26 (pp. 1197-1206). IEEE.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Train a descriptive representation of camera trap images by combining text encodings from GPT 3.5 and CLIP with image encodings from CLIP, LLaVa, and BERT for zero-shot (sort of) species classification in camera trap images.  Evaluate on Snapshot Serengeti and Terra Incognita.  Find that their approach outperforms previous zero-shot approaches (CLIP, BioCLIP, WildCLIP), achieving 48.6% and 41.9% cis- and trans-test accuracy, respectively.

Process MDv5 crops, not whole images (0.7 threshold).

Code is [here](https://github.com/Julian075/CATALOG).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/santamaria-2024_748.png" width="500">


<br/>**Petroni L, Natucci L, Massolo A. An Ecologist-Friendly R Workflow for Expediting Species-Level Classification of Camera Trap Images. Ecology and Evolution. 2024 Dec;14(12):e70544.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose an R workflow for using MDv5a boxes to train custom YOLOv8m.  Talks to Python via [reticulate](https://rstudio.github.io/reticulate/) (e.g. to run MD).  The workflow ends with labeling in Timelapse.

Code, model weights, and a Timelapse template are in the [supplementary material](https://onlinelibrary.wiley.com/action/downloadSupplement?doi=10.1002%2Fece3.70544&file=ece370544-sup-0001-DataS1.7z).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/petroni-2024_1000.jpg" width="500">


<br/>**Chalmers C, Fergus P, Wich S, Longmore SN, Walsh ND, Oliver L, Warrington J, Quinlan J, Appleby K. AI-Driven Real-Time Monitoring of Ground-Nesting Birds: A Case Study on Curlew Detection Using YOLOv10. arXiv preprint arXiv:2411.15263. 2024 Nov 22.**

Train YOLOv10x to detect several species (with a focus curlews an their predators and other co-occurring species); host the trained model via Conservation AI and demonstrated an end-to-end deployment with GSM-connected cameras uploading images to the platform.  Report F1s in the 95% range.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/chalmers-2024_925.jpg" width="500">


<br/>**Picek L, Neumann L, Matas J. Animal Identification with Independent Foreground and Background Modeling. arXiv preprint arXiv:2408.12930. 2024 Aug 23.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Propose a method for individual ID from camera trap images using explicit foreground and background modeling.  Use MDv5 to crop animals, then use SAM to separate foreground from background within the crop.  Train a EffficientNet-B3 as a feature extractor for individual ID.  Propose a novel method for processing foreground and background separately.  Evaluate on datasets of lynx and sea turtles.  Find that masking out background pixels slightly worsens overall accuracy, but improves accuracy slightly at new locations, and that their method provides significantly better results than baseline methods.


<br/>**Fergus P, Chalmers C, Matthews N, Nixon S, Burger A, Hartley O, Sutherland C, Lambin X, Longmore S, Wich S. Towards Context-Rich Automated Biodiversity Assessments: Deriving AI-Powered Insights from Camera Trap Data. arXiv preprint arXiv:2411.14219. 2024 Nov 21.**

Demonstrate a POC in which YOLOv10x is used to detect and classify species, and Phi-3.5-vision is used to read YOLOv10x labels (literally reading them from a rendered image) along with other metadata (time, temperature, etc.).  Use that information to drive a question-answering POC using Wikipedia and FAISS, to answer questions like "what animal is in this image, how much does it weight, and what is its IUCN status?".  Basically a broad exploration into lots of interesting ways one might use LLMs and RAG for camera trap applications.

<br/>**Breen CM, Currier WR, Vuyovich C, Miao Z, Prugh LR. Snow depth extraction from time-lapse imagery using a keypoint deep learning model. Water Resources Research. 2024 Jul;60(7):e2023WR036682.**

Train a keypoint detector (using ResNet-50) to find the top and bottom of a snow pole (for snow depth estimation) in camera trap images.

Code is [here](https://github.com/catherine-m-breen/snowpoles).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/breen-snow-2024_1000.jpg" width="500">


<br/>**Gadot T, Istrate Ș, Kim H, Morris D, Beery S, Birch T, Ahumada J.  To crop or not to crop: Comparing whole-image and cropped classification on a large dataset of camera trap images. IET Computer Vision, Nov 2024.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

(Full disclosure: I'm an author on this paper.)

Main contributions:

* Evaluate the benefit of cropping (MDv5a) for species classification (compared to classifying whole images).  Find that cropping provides an F1 improvement of around 25% on Wildlife Insights (WI) data, and that this result is reproducible on a novel LILA subset, and on iWildCam.
* Demonstrate the benefit of principled training data cleanup (primarily using MD to eliminate false positive labels), particularly for noisy datasets like iWildCam.
* Describe the WI training data (~51M images, of the 118M verified images in WI) and classification architecture (EfficientNetV2-M), and demonstrate that this architecture is a good idea, i.e. it provides SOTA accuracy on iWildCam


<br/>**Brook BW, Buettel JC, Aandahl Z. MEWC: A user-friendly AI workflow for customised wildlife-image classification. Preprint. 2024.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe the [MEWC](https://github.com/zaandahl/mewc) framework for training and running classifiers on MegaDetector crops.  Available classifiers include EfficientNet B0, V2S, V2M, and V2L.  Everything is packaged and run via Docker.  MEWC plays nicely with Camelot, by writing predictions to EXIF data, specifically by co-opting some metadata fields that are searchable in Camelot, but that no one really uses (photo-iso-setting, photo-exposure-value, and photo-fnumber-setting).  Clever!  Present a case study on \~5000 images from Tasmania.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/brook-mewc_1000.jpg" width="500">


<br/>**Goward SL. Using remote camera traps to monitor population demographics and community ecology of divii (Dall’s sheep): Part of a community-based monitoring program in the Northern Richardson Mountains, NT.  Doctoral dissertation, University of Victoria, 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

* "...employed novel methods in remote camera trapping as part of a community-based monitoring program to investigate Dall’s sheep population demography and predator-prey dynamics with grizzly bears"
* "found clear temporal segregation of nursery groups and grizzly bears, and showed that grizzly bears were more closely tracking nursery groups than ram bands, especially early in the spring when lambs are most vulnerable to predation".

Used MD (v4 for earlier images, later v5) for blank elimination, reviewed images in Timelapse.


<br/>**Koelman N.  Eyes in the wild: camera traps and hunter counts give similar moose reproductive outcome estimates. Masters thesis, Swedish University of Agricultural Science, SLU, Dept. of Wildlife, Fish and Environmental Studies. 2024.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

"This study investigates the effectiveness of camera trap deployments, both systematic and targeted, in estimating moose reproductive outcome estimates, specifically the proportions of females without calves, females with one calf, and females with two calves."  Compare camera traps to the "Älgobs" method, a system "where during the first seven hunting days of the first month of the hunting season hunters report the amount of moose seen and this number is divided by the number of hours spent looking by hunters".

"My results indicate that systematically deployed cameras provide reproductive outcome ratio estimates comparable to those of the proportions calculated with the Älgobs counts. The naïve occupancy estimates, despite not accounting for detection probabilities, yielded ratios similar to those from the multi-state occupancy models".

"This study underscores the potential of camera traps in providing reliable data on moose population ratios, particularly when combined with occupancy modelling. It shows the possible solution for the limitation of traditional method Älgobs, the time lag between moose counts and the production of management plans."

"The inclusion of AI tools like MegaDetector can further streamline the classification process and could improve the efficiency and accuracy of wildlife monitoring."

Primarily used TRAPPER for camera trap data management; also used a regional platform (viltbild.se).  Used MD thresholds of 0.1 and 0.7 for different datasets.  Likely MDv5, based on timing.


#### <i>Papers from 2023</i>

**Fennell MJ, Ford AT, Martin TG, Burton AC. Assessing the impacts of recreation on the spatial and temporal activity of mammals in an isolated alpine protected area. Ecology and Evolution. 2023 Nov;13(11):e10733.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Use 45 camera traps to assess the relationship between recreation activity and wildlife activity in Cathedral Provincial Park, BC.  Found "spatial co-occurrence between ungulates and recreation, consistent with the human shield hypothesis, but did not see the predicted negative relationship between larger carnivores and humans, except for coyotes".

Used MD (I'm mostly sure this was MDv4) to find human images with a confidence threshold of 0.9, then manually assigned recreation types (hiking, biking, etc.) to those images.


<br/>**Ayars J, Emmet RL, Bassing SB, Sanderfoot OV, Raby S, Karambelas A, James EP, Ahmadov R, Gardner B. Camera traps link population-level activity patterns with wildfire smoke events for mammals in Eastern Washington State. Fire Ecology. 2023 Dec;19(1):1-5.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at the effects of wildfire smoke (via PM2.5 measurement) on mammals in Washington; find a decrease in activity for bobcat, moose, and mule deer.  Used MD + Timelapse for image review.


<br/>**Cultrera L, Seidenari L, Del Bimbo A. Leveraging Visual Attention for out-of-distribution Detection. InProceedings of the IEEE/CVF International Conference on Computer Vision 2023 (pp. 4447-4456).**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)

They aim to support the detection of out-of-domain examples, i.e. species that weren't present in training.  They propose doing this by (a) training a classifier (which happens to be a ViT, but that's not the point), (b) generating visual attention maps from that classifier, (c) training an autoencoder on the attention maps, and (d) treating poor reconstruction of the attention map as an indicator of OOD data.

They evaluate on the "WildCapture" dataset: 60k images of species that appear to come from a variety of ecosystems.  Images are cropped with MD prior to classification.  They also evaluate on Caltech Camera Traps as OOD data.  It's unclear exactly how splitting works into train/val, but since this paper isn't really about classification, that doesn't really matter here, it just means that the classification accuracies may not represent a typical real-world scenario.  But they're clear on splitting into ID/OOD, which is the only thing that matters here.

They demonstrate high accuracy re: classifying images into ID/OOD.

The WildCapture dataset is available ([here](https://github.com/lcultrera/WildCapture)).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/cultrera_2023_997.jpg" width="500">


<br/>**Charlton G, Falzon G, Shepley A, Fleming PJ, Ballard G, Meek PD. The Sentinel Bait Station: an automated, intelligent design pest animal baiting system. Wildlife Research. 2023 Apr 17.**

Describe a prototype camera trap with on-board AI, along with a nearby bait dispenser connected via a local wireless link.  On-board AI is MobileNet v1 on a Raspberry Pi, trained on FlickR and iNat data, plus some (non-public) camera trap data.  Bait station is designed to deploy "standard-sized manufactured dog baits"

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/sentinel-bait-station_497.jpg" width="500">


<br/>**Dussert G, Chamaille-Jammes S, Dray S, Miele V. Beyond accuracy: score calibration in deep learning models for camera trap image sequences. bioRxiv. 2023:2023-11.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assess accuracy and calibration for several architectures at both the image and sequence level, and propose the use of [temperature scaling](https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-quantifying-uncertainty/temp-scaling.html) to improve calibration.  Work with the DeepFaune dataset (European camera trap images), use MDv5 to remove blanks and humans and to crop animals, ended up with 429k crops.  Split train/val across backgrounds (aka cameras).  Also evaluated on three out-of-sample test sets ("Pyrenees", "Alps", and "[Portugal](https://www.gbif.org/dataset/88228250-e465-494e-858e-3bc327de01d7)").  When looking at sequence-level confidence values, they compared max vs. average, and pre-softmax vs. post-softmax.  Compared EfficientNetv2, ConvNext, ViT Swin v2, and MobileNet v3, all in TIMM.

Findings:

* Calibration is negatively correlated with accuracy
* ConvNext gave the highest accuracy by a little, and the best calibration by a lot
* Temperature scaling helped calibration
* Sequence-level classification was higher (of course) than image-level classification; average post-softmax score performed the best among the four ways of generating sequence-level scores, but pre-softmax average (aka average logit) was only slightly worse, and much better calibrated, so they deemed that the best overall.

Code and cropped images are available [here](https://zenodo.org/records/10014376), full images for one dataset (Portugal) are available [here](https://www.gbif.org/dataset/88228250-e465-494e-858e-3bc327de01d7) (the image links are actually public links into Agouti).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/dussert-2023-calibration_1000.jpg" width="500">


<br/>**Breen C, Vuyovich C, Odden J, Hall D, Prugh L. Evaluating MODIS snow products using an extensive wildlife camera network. Remote Sensing of Environment. 2023 Sep 1;295:113648.**

This is not exactly a machine learning paper, but it gets as close as you can get without actually doing the ML part, and I know the authors <i>are</i> doing the ML part (just not in this paper), and it tees up an interesting ML problem, so, I'm including it.

Classify snow into five cover levels from 1181 camera traps in Norway and Sweden and compare to MODIS Snow Cover.  Manually labeled images in Timelapse with a snow score from zero to four, show good correlation with MODIS Snow Cover, nicely teeing up the problem of doing this automatically.  It's like the cliffhanger at the end of season 1.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/breen-snow_1000.jpg" width="500">


<br/>**Procko M, Naidoo R, LeMay V, Burton AC. Human presence and infrastructure impact wildlife nocturnality differently across an assemblage of mammalian species. PLoS ONE 18(5): e0286131. 2023.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at impacts of human disturbance on wildlife nocturnality.  Black bears more nocturnal in response to human detections, coyotes + hares less nocturnal in areas of higher trail density.  Coyotes + deer + hares more nocturnal near urban-wildland boundaries. Use MD for animal/human/vehicle/blank categorization.


<br/>**Ausband DE, Thompson SJ, Oates BA, Roberts SB, Hurley MA, Mumma MA. Examining dynamic occupancy of gray wolves in Idaho after a decade of managed harvest. The Journal of Wildlife Management. 2023:e22453.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate wolf occupancy across Idaho from 2016-2021; found relatively constant occupancy throughout the study, suggesting that wolves remain well-distributed throughout Idaho despite ESA delisting in 2011 and subsequent managed harvest.  Used MDv4 with a confidence threshold of 0.8 to eliminate blanks.


<br/>**McGee M. Mesopredator Occupancy and Passerine Richness Along an Urbanization Gradient in Central Coastal California.  Cal State Monterey Bay Master's Thesis.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate interactions among apex predators (coyotes, mountain lions), mesopredators (bobcats, gray foxes, domestic cats), and passerine richness in the Salinas Valley (CA).  Predator occupancy is evaluated with camera traps; passerine richness is evaluated with manual counts.  "Gray foxes displayed a strong negative relationship with coyote activity and a strong positive relationship with mountain lion presence, while coyotes were negatively associated with mountain lions. Distance to wildland patches was the top predictor for both felid species, neither of which were notably impacted by coyotes. While natural landscape and topography predictors had the greatest explanatory power for passerine richness, domestic cat activity also had a notable adverse effect on passerines, with more explanatory power than all other carnivore and human-related metrics."

Used MD to eliminate blanks/people, did species classification in Timelapse.


<br/>**Anderson AK, Waller JS, Thornton DH. Canada lynx occupancy and density in Glacier National Park. The Journal of Wildlife Management. 2023 May;87(4):e22383.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Study lynx populations in Glacier National Park.  Used paired cameras on opposite sides of hiking trails, several meters off of the trail.  Used MD to isolate animal images, sorted images using Windows Explorer, and used CamtrapR for analysis.  

Conclusions:

* "...our results suggest that GNP may be more suitable for lynx than previously projected"
* "Although average park-wide lynx density was low (1.28/100km2) compared to populations in the core of the range, park-wide abundance was substantial ... . Based on our results, we propose that GNP should be considered as a potentially important area for lynx habitat refugia in a warming climate."
* "...the ability to estimate lynx density from coat markings during summer may be an important advancement for lynx conservation efforts in landscapes where winter monitoring techniques ... are difficult or impossible to apply."


<br/>**Stewart LN. Integrating camera traps and autonomous recording units for wildlife monitoring in the Northwest Territories (Doctoral dissertation, University of British Columbia).**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Methodology work on combining camera traps and ARUs in the NWT, specifically to create habitat models for sandhill crane, found that "ARUs made the best inferences at the landscape scale, while cameras made the best inferences at the home range scale".  Used MDv4 (confidence threshold 0.2) to remove blanks, then processed images in WildTrax.


<br/>**Justus W.  Activity Overlap and Risk of Mycobacterium bovis Transmission Between Wild European Mammals. Bangor University MSc thesis, 2023.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Looks at interspecies overlap of species that may carry and transmit bovine tuberculosis in Wales (badgers, deer, boxes).  Found that there is badgers and foxes have a high degree of temporal overlap.  Used MegaDetector to filter out blanks, then processed in digiKam.


<br/>**Clarfeld LA, Sirén AP, Mulhall BM, Wilson TL, Bernier E, Farrell J, Lunde G, Hardy N, Gieder KD, Abrams R, Staats S. Evaluating a tandem human-machine approach to labelling of wildlife in remote camera monitoring. Ecological Informatics. 2023 Aug 10:102257.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the benefits of showing bounding boxes on human annotator performance (but not on the task you might expect, more on this below).  Used data from 12 cameras, selected 100 consecutively-captured images from each camera (1200 total images) and chose the capture ranges to get to roughly a 50% blank rate.  Did their tagging in [AMMonitor](https://code.usgs.gov/vtcfwru/ammonitor), which allows both class and box annotations.  The six authors (all experts) were the annotators, and each image was subjected to three treatments: (1) bounding boxes added by MDv5 (threshold 0.1), annotators were expected to add/correct boxes, (2) no ML assistance, annotators were expected to add/correct boxes, (3) no boxes provided or expected.

At ct=0.1, they found a MD recall of 91.5% and a precision of 92.6% (3.6% FN rate).

Summary of findings: "Overall, we found that tagging images with ML bounding boxes is nearly twice as fast as tagging with bounding boxes, unassisted. Tagging images with only the species label (without bounding boxes) was the fastest tagging method, although not significantly different relative to tagging with ML bounding boxes."  

<i>Breaking the fourth wall and leaving "objective summary mode"...</i>

The condition I really want to know about was not tested: using ML bounding boxes but with no expectation that images end up with boxes.  This is 99.999% of MD use, and while it's always been a hypothesis that boxes make users faster at the thing they spend most of their time on (species classification, after blanke elimination with MD), we've never evaluated it.  This paper answers some interesting questions, but *just* misses the one I would most like to see answered.  This paper is really asking about the value of bounding boxes for <i>preparing detector (or cropped classifier) training sets</i>, which is an important question, just not the one that's top of mind for me and most MD-based workflows.


<br/>**Check C. A Mechanistic Examination of Interspecific Competition Between Wild and Domestic Herbivores.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Analyzes forage competition between mule deer and cattle in Utah, found evidence that "cattle abundance reduces deer abundance in forage-rich areas".  Used MD to filter blanks, then processed images in Camelot.


<br/>**Barash, A., Preiss-Bloom, S., Machluf, Y., Fabbri, E., Malkinson, D., Velli, E., Mucci, N., Barash, A., Caniglia, R., Dayan, T. and Dekel, Y., 2023. Possible origins and implications of atypical morphologies and domestication-like traits in wild golden jackals (Canis aureus). Scientific Reports, 13(1), p.7388.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Case study exploring four golden jackals in Israel that appeared in camera trap data, showing unusual morphological traits (e.g. white patches).  Camera trap data included \~1M images from \~60 cameras, including \~65k images of golden jackals.  Most of the paper is about genetic analysis to determine lineage, e.g. the presence of domestic dog DNA.  But this is a survey about camera trap ML, so... I'm just noting that they collected 1M images, and filtered out \~65% of them using MegaDetector, presumably MDv4 based on their confidence threhsold of 0.8.  Reviewed the remaining (animal) images in Camelot.


<br/>**Jia L, Tian Y, Zhang J. Neural architecture search based on packed samples for identifying animals in camera trap images. Neural Computing and Applications. 2023 Jan 29:1-23.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Explore neural architecture search to generate edge-friendly architectures for camera trap data.  Also propose a novel mosaic approach that they call "animal-patch packing", to pack lots of cropped animals into each image to accelerate training, and use a multi-label loss function so they can pack multiple species into the same training image (see packing examples belolow).  Evaluate on NACTI, and a dataset that I think used to be available [here](https://computervisionlabudea.wordpress.com/identification-of-animal-species-on-camera-trap-images/), but now 404s.  Prototype on a Jetson TX2.

Publish additional bounding boxes for both datasets [here](https://github.com/wildlifeZhang/dataset_annotations/).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/jia-2023_1000.jpg" width="500">


<br/>**Bassing SB, DeVivo M, Ganz TR, Kertson BN, Prugh LR, Roussin T, Satterfield L, Windell RM, Wirsing AJ, Gardner B. Are we telling the same story? Comparing inferences made from camera trap and telemetry data for wildlife monitoring. Ecological Applications. 2023 Jan;33(1):e2745.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compared camera trap and collar data for spatial distribution analysis.  Looked at two areas in Eastern Washington, totaling 240 unique sites, each monitored for one year.  Processed images with MegaDetector and Timelapse; two technicians reviewed each non-empty image.

Found overall agreement in occupancy analysis and in the directionality of predictors, but also found substantial discrepancies in effect sizes of predictors and the ranked importance of predictors.  "Our findings demonstrate that data from camera traps and GPS-collars yield inconsistent inferences about covariate-specific estimates of wildlife-habitat associations, but inferences are more consistent at broad-scales and from a more qualitative perspective."


<br/>**Anderson AK, Waller JS, Thornton DH. Partial COVID-19 closure of a national park reveals negative influence of low-impact recreation on wildlife spatiotemporal ecology. Scientific Reports. 2023 Jan 13;13(1):687.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Looked at the impact of COVID-19 closure on wildlife space use in Glacier National Park; found consistent negative responses to human recreation across most species, e.g.: "12 of 14 species used a fewer number of sites in the year that the park was open to recreation".  Also found that carnivores (bears, coyotes, foxes) were more nocturnal during the open period.

Used camera traps at 40 sites in each year (during and after COVID closures) (i.e., 2020 and 2021).  Used MegaDetector to separate animals/blanks/humans.


<br/>**Munguía-Carrara M, Schmidt MF, Sierra R, López JC, Valenzuela-Galván D. Comparison of Biomass of Exotic and Native Mammals Between Temperate and Tropical Forests of Mexico. In Mexican Fauna in the Anthropocene 2023 Jan 31 (pp. 515-525). Cham: Springer International Publishing.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Assess the difference between domestic and wild animals in Mexican temperate and tropical forests, using camera trap data from 2014-2018.  They find that the biomass of exotic (domestic) animals (as a fraction of total mammalian biomass) is 80% and 87%, respectively, in tropical and temperate forests.

They had a wild number of blanks; only 7604 positives in 370,800 total images.  Used MegaDetector (version unspecified, confidence threshold 0.3, so probably MDv5) to eliminate blanks.


<br/>**Penn MJ, Miles V, Astley KL, Ham C, Woodroffe R, Rowcliffe M, Donnelly CA. Sherlock—A flexible, low-resource tool for processing camera-trapping images. Methods in Ecology and Evolution. 2024 Jan;15(1):91-102.**

Present a new tool (Sherlock) for camera trap image processing; test it on \~241k images from 46 cameras in the UK to identify badgers.  Correctly classified 91.9% of badgers and removed 49.3% of blanks.

Use background subtraction, based on a rolling window of N images.  A background series must consist of consecutive day/night images (i.e., a background series can't span the transition from non-flash to flash images).  Generate bounding boxes by sampling random points on an image and comparing to background, and do a sort of floodfill from "disturbance" points (points that are different from the background) to find the extent of the animal.  Use the disturbance region to estimate a bounding box.  Do an analysis of human time saving, finding that Sherlock substantially reduces human tagging time.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/penn-2022_1000.jpg" width="500">


<br/>**Simões F, Bouveyron C, Precioso F. Simões F, Bouveyron C, Precioso F. DeepWILD: Wildlife Identification, Localisation and estimation on camera trap videos using Deep learning. Ecological Informatics. 2023 Jul 1;75:102095.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Test on videos from 35 camera traps in France, containing 31 species, from which they extract \~88k frames.  Used MDv4 with a 90% confidence threshold to generate boxes and assign labels for all the single-species images; for the 4% that were multi-species, they handled those manually.  Used those species-labeled boxes to fine-tune MDv4 (!!!).  This is the only time I've ever hear of <i>anyone</i> fine-tuning MDv4!  Props to them.  Used box counts for counting.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/simoes-2022_1000.jpg" width="500">


<br>**De Lorm T, Horswill C, Rabaiotti D, Ewers R, Groom R, Watermeyer J, Woodroffe R, Fund AW. Optimising the automated recognition of individual animals to support population monitoring. Ecology and Evolution. 2023 Jun 28.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Develop a pipeline for isolating and cropping images of wild dogs, and performing automated individual ID.  Compare [HotSpotter](https://oar.princeton.edu/bitstream/88435/pr1dz29/1/AM_HotSpotter_Patterned_Species_Instance_Recognition.pdf), [I3S Pattern](https://reijns.com/i3s/i3s-pattern/), and [Wild-ID](https://faculty-directory.dartmouth.edu/douglas-thomas-bolger).  Using handheld images, not camera trap images.

Pipeline stages:

* Used MegaDetector for cropping
* Filtered crops based on aspect ratio
* Used a custom CNN to identify individuals that were standing (which are more suitable for individual ID)
* Used another custom CNN to recognize left vs. right flanks
* Used [rembg](https://github.com/danielgatis/rembg) to crop backgrounds out of the crops
* Fed to each of the three candidate individual ID tools

Evaluated MegaDetector (version unknown), but confidence thresholds aren't specified, so it's hard to interpret this particular analysis.  Found that MegaDetector had a false positive rate of 4.9%, and - by the definition that matters for their application, based on suitable crops, not just the presence of an animal - a false negative rate of 0.7%.  A different definition of false negative rate yields a (pretty dismal) false negative rate of 17.4%.  Which, in my super-duper-biased opinion, seems really unusual for large animals in well-lit images, so I'm not sure what's up there; I'd be interested in seeing confidence thresholds.

Found that HotSpotter achieved the highest matching accuracy among the individual ID systems they compared.  Found the best performance when using full crops (rather than just cropped flanks) and background removal (rather than the raw pixels).  Found better performance on Zimbabwean wild dogs than Kenyan wild dogs, due du the latter having darker and more uniform coats.


<br/>**Suessle V, Arandjelovic M, Kalan AK, Agbor A, Boesch C, Brazzola G, Deschner T, Dieguez P, Granjon AC, Kuehl H, Landsmann A. Automatic Individual Identification of Patterned Solitary Species Based on Unlabeled Video Data. arXiv preprint arXiv:2304.09657. 2023 Apr 19.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Address the open set problem for individual ID of patterned species (particularly solitary species) in camera trap images by assuming that within a video, an animal is unique, so you get many views of a new data point for free.  Focus on leopards.  Use MD to extract boxes around leopards, and Zooniverse to pull leopard videos from the original dataset.  Use HotSpotter for feature extraction.

Tested on 210 videos from the PanAf leopard dataset, finding 116 matches (I think this indicates 55% recall), of which 97 were correct (83.6% precision).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/suessle-individual-id.png" width="500">


<br/>**Bothmann L, Wimmer L, Charrakh O, Weber T, Edelhoff H, Peters W, Nguyen H, Benjamin C, Menzel A. Automated wildlife image classification: An active learning tool for ecological applications. arXiv preprint arXiv:2303.15823. 2023 Mar 28.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Present an active learning pipeline for detection and classification for camera traps, including a pretrained model for six European deer species.  Code is available [here](https://github.com/slds-lmu/wildlife-ml).

Experiment on a dataset of \~50k images from 37 camera traps in Europe.  Use MD (version not specified) for cropping and blank elimination; optimize the threshold during the training process, rather than using a fixed threshold.  Crop boxes and resize to 224x224, assigning the image-level label to each box (their data doesn't have multi-species images).

Compare InceptionResNetv2, Xception, and DenseNet121; compare MD thresholds from 0.1 to 0.9.  Get the highest F1 from Xception and a MegaDetector confidence threshold of 0.5.  Also compare to not cropping at all, and show that cropping provides an F1 boost of around 0.05: significant, though not overwhelming, largely because their classification accuracy is pretty high to start with.

Evaluate on Channel Islands Camera Traps in an appendix

Code is [here](https://github.com/slds-lmu/wildlife-ml) and [here](https://github.com/slds-lmu/wildlife-experiments/).


<br/>**He W, Luo Z, Tong X, Hu X, Chen C, Shu Z. Long-Tailed Metrics and Object Detection in Camera Trap Datasets. Applied Sciences. 2023 May 14;13(10):6029.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Quantify the "long-tailedness" of camera trap datasets, in terms of both class distribution and box size distribution, and also introduce a novel detection approach intended to better handle box size imbalance. 

Used 11 datasets from LILA, and a new camera trap dataset from the Chebaling Reserve in China, on which they ran MegaDetector to get boxes, then manually filtered out bad boxes.

Used the [Gini coefficient](https://en.wikipedia.org/wiki/Gini_coefficient) to assess class imbalance; they find that "the Gini Coefficient of the camera trap datasets is generally very large, reaching over 0.9: this indicates that the sample size of various species in camera trap datasets is generally and extremely imbalanced."

Also used the Gini coffidience to assess box size imbalance; they find that "the Gini Coefficients of the object/box-level scale imbalance of the three camera trap datasets were all greater than COCO and LVIS 1.0, so the object/box-level scale imbalance was also extremely long-tailed. Moreover, according to the areas of the objects shown in Table 5, we can conclude that there is a huge difference between camera trap and benchmark datasets."

They asses the [DINO](https://github.com/IDEA-Research/DINO) object detection framework with the [BatchFormer](https://github.com/zhihou7/BatchFormer) module (which is intended to handle imbalanced distributions), showing that the BatchFormer module helps.

Breaking the fourth wall for a moment: I couldn't resist including their nice collection of LILA thumbnails...

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/he-2023-lila-thumb_1000.jpg" width="500">


<br/>**Norman DL, Bischoff PH, Wearn OR, Ewers RM, Rowcliffe JM, Evans B, Sethi S, Chapman PM, Freeman R. Can CNN-based species classification generalise across variation in habitat within a camera trap survey?. Methods in Ecology and Evolution. 2023 Jan;14(1):242-51.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare three architectures wrt their ability to generalize to new camera locations in Borneo.

Evaluate on a dataset of \~378k images from 640 cameras.  Downsized images are available [here](https://zenodo.org/record/6627707).  Limited images per class to 5000, finding that using more than that improved Top-1 accuracy but reduced F1 (suggesting bias toward common classes).  Resized to 256x256 prior to training.

Compared VGG16, Inceptionv3, and ResNet-50.  Also compared cropping with MDv3 prior to resizing.  Found the highest F1 from Inceptionv3.

Used a measure of habitat disturbance to separate the cameras into different ecosystem types for testing generalization.  Found that cropping prior to resizing increased both F1 and generalizability, with the caveat that they manually filtered MDv3 false negatives; when they include those, the image-level F1 goes *down* with cropping, but not because of the cropping.  Also found that performance was worse not only at new cameras, but at unseen disturbance levels, i.e., cameras that are measurably different than the training cameras.

"This study highlights the ongoing issue of poor performance of automated species classifiers across unseen locations in camera trap studies. Importantly, it also demonstrates that unseen backgrounds (here disturbance levels) can further impair classification performance. ... Generalisability can be improved by the use of bounding-box object detection prior to species classification, but the use of bounding boxes did not completely eliminate the problem."


<br/>**Beirne C, Thomas M, Bastoe A, Flatt E, Diaz GI, Chulla DR, Mullisaca FP, Quispe RV, Quispe CQ, Forsyth A, Whitworth A. Scouts vs usurpers: alternative foraging strategies facilitate coexistence between neotropical cathartid vultures. Authorea Preprints. 2023 Apr 26.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Characterize scavenger behavior at carcass sites in the Peruvian Amazon, using a combination of movement data (from vultures) and camera traps.  Two camera traps were placed at each carcass site during the study (2m and 5m away, respectively); images were identified to the species level using Wildlife Insights.  Conclude, for example, "at carcasses, Greater-yellow headed vultures typically arrived first, but were rapidly outnumbered by both King and Black vultures".


<br/>**Chalmers C, Fergus P, Wich S, Longmore SN, Walsh ND, Stephens P, Sutherland C, Matthews N, Mudde J, Nuseibeh A. Removing Human Bottlenecks in Bird Classification Using Camera Trap Images and Deep Learning. arXiv preprint arXiv:2305.02097. 2023 May 3.**

They aim to automate camera-trap-based bird surveys.  They train on \~33k images of 10 European bird species, from iNaturalist and some private camera deployments.  Annotated the images with Conservation AI, trained Faster-RCNN on ResNet-101 in TF.  Also present an implementation of a service running on the Conservation AI platform, with real-time cameras near bird feeders.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/chalmers-2023-birds_1000.jpg" width="500">


<br/>**Parsons SM. Out of the Frying Pan and Into the Fire: How Hunting Affects the Diel Activity Patterns of Ungulates in Lubrecht Experimental Forest.  University of Montana undergraduate thesis. 2023.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Look at he impact of hunting activity on ungulate (white-tailed deer) and puma behavior in Montana.  Found weak (and less than expected) but non-zero evidence for hunting avoidance behavior in deer.

Processed \~41k images from 30 cameras through Wildlife Insights.  Cite some accuracy stats that I'm 95% sure are from Velez et al.; they're cited as "Wildlife Insights 2022".  In context it's slightly hard to tell whether these are new stats being reported on the present data, or citing Velez et al, or another paper, but I'm going with Velez et al.


<br/>**Cremeans A. Predators in Paradise: Ecotourism and Predator-Prey Dynamics in Monteverde, Costa Rica.  University of Montana undergraduate thesis. 2023.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)
![Video](https://img.shields.io/badge/-Video-orange)

Look at data from 16 camera traps to evaluate the impact of ecotourism on the temporal overlap of predator-prey species in Costa Rica.  They found that "overlap between predators and prey increased by about 23% at the site with higher human activity."

For one of the two sites, they classified \~5k images with Wildlife Insights.  They indicate that "Preliminary data suggests species were correctly classified > 95% of the time, even in Monteverde. Example species that Wildlife Insights struggled to correctly classify margay versus ocelot, opossums, and rodents. Manually correcting the few incorrect classifications took minimal time investment compared to classifying all 5,002 images without Wildlife Insights."  The other site used video, for which they used Timelapse.


<br/>**Brookes O, Mirmehdi M, Kühl H, Burghardt T. Triple-stream Deep Metric Learning of Great Ape Behavioural Actions. arXiv preprint arXiv:2301.02642. 2023 Jan 6.**

![Video](https://img.shields.io/badge/-Video-orange)

Combine three data streams - body part segmentation / pose analysis, RGB video, and optical flow - to analyze ape behavior from video.  Classify behaviors like sitting, walking, standing, etc.  Data is 500 annotated videos from Africa, with per-frame body part annotations and behavioral labels.  Each of the three streams is fed into a ResNet-50 backbone, and the final output vectors from all three models are combined into the final behavioral classifier.  Data are not publicly available, but metadata [here](http://people.cs.bris.ac.uk/~burghard/mpi2019.txt) suggests contacting the data owner, who may make the data available by request.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/brookes-2023_800.jpg" width="400">


<br/>**Fergus P, Chalmers C, Longmore S, Wich S, Warmenhove C, Swart J, Ngongwane T, Burger A, Ledgard J, Meijaard E. Empowering Wildlife Guardians: An Equitable Digital Stewardship and Reward System for Biodiversity Conservation using Deep Learning and 3/4G Camera Traps. Remote Sens. 2023, 15(11).**

Explore the use of an automated, connected camera trap system to pay guardians/stewards for wildlife observations.  Used Conservation AI to annotate data, and used the TFODAPI to train a new Faster-RCNN with a ResNet-101 backbone.  Cameras are 3/4G-connected.  Demonstrate that the system is robust in the field for several months.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/fergus-2023_1000.jpg" width="500">


<br/>**Maile RE, Duggan MT, Mousseau TA. The successes and pitfalls: Deep-learning effectiveness in a Chernobyl field camera trap application. Ecology and Evolution. 2023 Sep;13(9):e10454.**

Train a custom detector for 16 species, try to assess environmental factors that impact classification accuracy with GLMMs.  Didn't find much in terms of unexpected variables, but maaaaaybe some positive impact of higher temperature, and clear but unsurprising impact of day vs. night and precipitation.  Trained Faster-RCNN in TensorFlow.


<br/>**Dertien JS, Negi H, Dinerstein E, Krishnamurthy R, Negi HS, Gopal R, Gulick S, Pathak SK, Kapoor M, Yadav P, Benitez M, Ferreira M, Wijnveen AJ, Lee ATL, Wright B, Baldwin RF. Mitigating human–wildlife conflict and monitoring endangered tigers using a real-time camera-based alert system, BioScience, 2023.**

Case study on a deployment of [TrailGuard AI](https://www.nightjar.tech/) in India.  Supplementary material has some description of the AI components, but not a lot; they mention that [CVEDIA](https://www.cvedia.com/) did the training, and that synthetic 3D models are used for training.  They also indicate that after the edge model detects and transmits an event of interest, a trained YOLOv5 is used in the cloud.  Edge inference runs on an Intel Myriad X.  Primary transmission is cellular, though the device supports a long-range radio.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/trailguard_1000.jpg" width="500">


<br/>**Mitterwallner V, Peters A, Edelhoff H, Mathes G, Nguyen H, Peters W, Heurich M, Steinbauer MJ. Automated visitor and wildlife monitoring with camera traps and machine learning. Remote Sensing in Ecology and Conservation. 2024 Apr;10(2):236-47.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate MDv4.1 in a mostly-automated context for counting humans, vehicles, and animals in park trails in Germany.  Evaluated on 352,426 images (229k humans/vehicles, 114k animals).  Tagged with xnviewmp and Trapper.  Generally report results at a 95% confidence threshold, which is really high for most applications, but they are optimizing for counting accuracy, not for recall, so, it's reasonable.  On a relatively balanced dataset, found 96% accuracy for animals, 94% accuracy for people, and 99% accuracy for vehicles.  Found accuracy \~3% lower at night for animals @ the 95% confidence threshold.  Find that daily counts from MDv4.1 correlate well with manual counts (see below).  Really nice figure highlighting what a multi-stage workflow might look like (also see below).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rse2367-fig-0005-m_1000.jpg" width="500">

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rse2367-fig-0007-m_1000.jpg" width="500">


<br/>**Henrich M, Burgueño M, Hoyer J, Haucke T, Steinhage V, Kühl HS, Heurich M. A semi-automated camera trap distance sampling approach for population density estimation. Remote Sensing in Ecology and Conservation. 2023.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Highlight the importance of distance estimation in population estimation, and propose a semi-automated workflow for population estimation for 10 European species.  For each camera, they collected calibration images with a ranging pole (or human serving as a ranging pole) at distances 1-15m @ 1m intervals.  Used the [distance-estimation toolkit](https://github.com/timmh/distance-estimation) to estimate distances within MDv4 boxes (threshold 0.75), and used the 20th percentile of estimated distance within a box as the distance to the animal.

Re: MDv4 accuracy: "The percentage of animals not detected by MegaDetector varied widely between species, ranging from 4% for water rail to 39% for wild boar". ... In general, recall across species was not related to the distance from the CT ... . However, distance had a negative effect on the proportion of automatically detected roe deer (P=0.03), beaver (P=0.006) and wild boar (P=0.0001) relative to the overall trend ... . In this study area, 3.8% of the automated detections were false positives and their distribution closely followed that of true positives, with a peak at the 4- to 5-m interval ... ."  I'm not sure what's up with poor performance on wild boar.

Generally pretty bullish on automating depth measurement: "Our study demonstrates that distance estimates obtained with a deep-learning approach based on standard monocular photos can provide reliable population density estimates, assuming both a small number of missed animals not accounted for by the detection probability and unbiased reference depth images. Potential errors can be minimized by compliance with CT placement guidelines as well as analytical approaches. The method is an important step in the establishment of a largely automated pipeline for the analysis of CT data aimed at the estimation of population densities, which includes the detection of animals in the images, species classification and distance estimation."  Estimate a \~13x reduction in data processing time for workflows where distance sampling is necessary.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rse2362-fig-0002-m_1000.jpg" width="500">

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rse2362-fig-0005-m_1000.jpg" width="500">


<br/>**van Lunteren P. AddaxAI (formerly EcoAssist): A no-code platform to train and deploy custom YOLOv5 object detection models. Journal of Open Source Software. 2023 Aug 4;8(88):5581.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describes the main components of [AddaxAI](https://github.com/PetervanLunteren/AddaxAI).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/addaxai_1000.png" width="500">


<br/>**Lonsinger RC, Dart MM, Larsen RT, Knight RN. Efficacy of machine learning image classification for automated occupancy-based monitoring. Remote Sensing in Ecology and Conservation. 2023.**

Evaluate various semi-automated workflows to assess potential time-savings for annotating \~400k images of rabbits, foxes, and pronghorns (from Utah).

Classified images using two manual approaches, one semi-automated approach, and four fully automated approaches.  Used MLWIC2 for classification.  Assessed accuracy, but also the impact of an automated approach on occupancy estimation.  Really thorough evaluation of the impact of all types of ML errors in semi- and fully-automated approaches on species-specific occupancy models, though somewhat specific to MLWIC2. Generally pessimistic on full automation any time soon, but somewhat optimistic on semi-automated approaches that save time: "Our study demonstrates that error rates of fully automated image classification approaches may lead to unreliable occupancy-based estimates and erroneous conclusions, but that a semi-automated approach with automated removal of empty images can reduce labor without significantly altering estimates or inferences".


<br/>**Bohnett E, Faryabi SP, Lewison R, An L, Bian X, Rajabi AM, Jahed N, Rooyesh H, Mills E, Ramos S, Mesnildrey N. Human expertise combined with artificial intelligence improves performance of snow leopard camera trap studies. Global Ecology and Conservation. 2023 Jan 1;41:e02350.**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Evaluate the use of Whiskerbook to accelerate individual ID for snow leopards with both novices and experts.  Founds that Whiskerbook helped everyone, but even with Whiskerbook, novices make more mistakes than is probably tolerable for abundance estimates. Images are from zoos, but still, that's progress toward individual ID using camera traps.


<br/>**Bjerge K, Alison J, Dyrmann M, Frigaard CE, Mann HM, Høye TT. Accurate detection and identification of insects from camera trap images with deep learning. PLOS Sustainability and Transformation. 2023 Mar 15;2(3):e0000051.**

Trained YOLOv5 to recognize insects in a dataset of \~30k images, with \~93% precision and \~93% recall.  Found that YOLOv5 was lots better than YOLOv3, but within YOLOv5, found that "the increased image and model size from 640 (640v5m) to 1280 (1280v5s6) pixels provides only a slight improvement with an increased F1-score of 0.01 with nine classes. The difference between the 1280v5s6 and 1280v5m6 models was also minimal...".

Camera trap setup looks like this:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/journal.pstr.0000051.g001_1000.jpg" width="500">

...such that objects of interest look like this:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/journal.pstr.0000051.g002_1000.jpg" width="500">

Annotations were collected on Zooniverse ([PollinatorWatch](https://www.zooniverse.org/projects/tokehoye/pollinatorwatch)).  Data is available [here](https://doi.org/10.5281/zenodo.7395751).


<br/>**Krivek G, Gillert A, Harder M, Fritze M, Frankowski K, Timm L, Meyer-Olbersleben L, von Lukas UF, Kerth G, van Schaik J. BatNet: a deep learning-based tool for automated bat species identification from camera trap images. Remote Sensing in Ecology and Conservation. 2023 May 9.**

Trained a multi-stage pipeline for detecting and classifying nine species of bats in a custom camera trap: (1) a species-agnostic Faster-RCNN on ResNet-50, (2) a U-Net run on the crops to remove background, and a 3 x MobileNetv3 ensemble for species classification.  Achieved a test accuracy on untrained sites ranging from 0.95 to 1.0 at most sites, but only 0.38 at one site (a bit of site-specific training fixed that issue).  Classification accuracy at untrained sites ranged from 18% to 90%, but in all cases, a bit of site-specific training improved performance to >95%.

Code is [here](https://github.com/GabiK-bat/BatNet).

Gestalt of the images:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/4Myotis_daubentonii_1000.jpg" width="500">


<br/>**Xie P, Gao R, Lu W, Shen L. Weakly supervised bounding-box generation for camera-trap image based animal detection. IET Computer Vision. 2025 Jan;19(1):e12332.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Explore a bootstrapping approach where they train a small, single-class detector (SSD) on a small subset of Snapshot Serengeti, run that on lots of Snapshot Serengeti images, filter detections with a low confidence threshold but only keep images where the number of boxes is reasonable, and use the boxes from that inference pass - and the very large number of species labels - to train a larger, multi-class detector.


<br/>**Pahuja V, Luo W, Gu Y, Tu CH, Chen HY, Berger-Wolf T, Stewart C, Gao S, Chao WL, Su Y. Bringing Back the Context: Camera Trap Species Identification as Link Prediction on Multimodal Knowledge Graphs. arXiv preprint arXiv:2401.00608. 2023 Dec 31.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Formulate species classification as a multimodal graph prediction problem, where each training image is represented as the image, location (if available), time, and taxonomic information.  Images are encoded using a pre-trained ResNet-50; the learning in this paper isn't the image processing, it's the embedding of all the inputs (including the image embedding) into a space that allows prediction of a knowledge graph edge (e.g., is this image likely a member of this category?) (or, in theory, is this image likely taken from this lat/lon?).  Evaluate on iWildCam-WILDS and Snapshot Mounta Zebra.  Split based on location.  Find a performance benefit from using their system (COSMO) with taxonomic information.

Code is [here](https://github.com/OSU-NLP-Group/COSMO).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/cosmo_1000.jpg" width="500">


<br/>**Gabeff V, Russwurm M, Tuia D, Mathis A. WildCLIP: Scene and animal attribute retrieval from camera trap data with domain-adapted vision-language models. bioRxiv. 2023:2023-12.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Fine-tune [CLIP](https://openai.com/research/clip) on camera trap images.  The text encoder is frozen; they fine-tune the visual backbone, by generating text descriptions based on metadata.  They use Snapshot Serengeti S1-S6, so they have metadata about time and age, and can generate training examples like "a moving leopard in the morning".  Train and evaluate on the public MD crops (single-species images only).  The task they want to evaluate is a retrieval task, which <i>can</i> just be used for species classification (e.g. "show me all the lions", "show me all the wildebeest"), but can also be used for more complex queries ("show me all the topi calves at location x").  Find that domain-specific fine-tuning significantly improves performance compared to off-the-shelf CLIP.

Code is [here](https://github.com/amathislab/wildclip).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildclip_1000.png" width="500">


<br/>**de la Rosa D, Rivera AJ, del Jesus MJ, Charte F. PARDINUS: Weakly supervised discarding of photo-trapping empty images based on autoencoders. arXiv preprint arXiv:2312.14812. 2023 Dec 22.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose an autoencoder to facilitate empty image identification.  Cluster images into groups using K-means directly on RGB values (it's unclear what tends to fall out of these groups, i.e. whether these are locations, vegetation types, etc.), then train an autoencoder per cluster.  Determine whether an animal is present by "analyzing the dissimilarities between the original image and its reconstruction generated by the RAE".  Evaluate on a dataset of \~46k images from Spain.  Splitting appears to be random, i.e. not by location, though this is a little less problematic here than it usually is, since the assumption is that images would be re-clustered for every study.  Found an AUC of .97, compared to .93 for MegaDetector, but higher accuracy (93% vs. 88%) for MD.


<br/>**Bohnett E, Holmberg J, Faryabi SP, An L, Ahmad B, Rashid W, Ostrowski S. Comparison of two individual identification algorithms for snow leopards (Panthera uncia) after automated detection. Ecological Informatics. 2023 Nov 1;77:102214.**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Train a ResNeXt-based PIE network for individual ID of snow leopards, and compare to HotSpotter; find that combining both approaches outperforms either approach alone.  Both are deployed in Whiskerbook.

Operate on cropped snow leopards, using a custom YOLOv2, and do background subtraction within the box using Wild Me's custom background subtractor.  PIE training uses 829 annotations for 126 individuals from wild and captive sites.

Code for the PIE piece is [here](https://github.com/WildMeOrg/wbia-plugin-pie-v2).  

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/bohnett-2023_1000.jpg" width="500">


<br/>**Schneider D, Lindner K, Vogelbacher M, Bellafkir H, Mühling M, Farwig N, Freisleben B. Recognizing European mammals and birds in camera trap images using convolutional neural networks. In 3rd International Workshop on Camera Traps, AI, and Ecology 2023.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Train EfficientNetV2 and ConvNextBase to recognize European wildlife in camera trap images, calling particular attention to the presence of birds in data.  Data and models are released publicly.  Classifiers are run on MDv5a crops, resized to 300x300.  Included an "empty" class.  Although they are targeting European species, they also pull in data from Caltech Camera Traps, ENA24, Idaho Camera Traps, Missouri Camera Traps, NACTI, and WCS Camera Traps, as well as non-camera-tra data from Kaggle and NABirds.  Found that ConvNext slightly outperforms EfficientNet V2.

Code is [here](https://github.com/umr-ds/Marburg-Camera-Traps).

Data and models are [here](https://data.uni-marburg.de/handle/dataumr/246).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/schneider-2023_813.jpg" width="500">


<br/>**Fabian Z, Miao Z, Li C, Zhang Y, Liu Z, Hernández A, Montes-Rojas A, Escucha R, Siabatto L, Link A, Arbeláez P. Multimodal Foundation Models for Zero-shot Animal Species Recognition in Camera Trap Images. arXiv preprint arXiv:2311.01064. 2023 Nov 2.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Propose the use of large multimodal models to extract text descriptions of camera trap images, which are classified by using an LLM to query a large text knowledge base.  The knowledge base is constructed by automatic summarization of the Wikipedia articles on species present in camera trap images on LILA.  Do some prompt and threshold tuning on data from LILA, evaluate on a novel dataset from Colombia.  The images being evaluated are MD crops.  Find that their approach ("WildMatch") provides better results than off-the-shelf CLIP.


<br/>**Chen H, Lindshield S, Ndiaye PI, Ndiaye YH, Pruetz JD, Reibman AR. Applying Few-Shot Learning for In-the-Wild Camera-Trap Species Classification. AI. 2023 Jul 31;4(3):574-97.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Describe methods for few-shot learning on a dataset of ~55k videos and ~122k images from camera traps in Senegal.  Run MegaDetector on one frame per 3s in the videos, then sample 8k of the resulting ~64k bounding boxes as a benchmark.  Train a classifier on Snapshot Serengeti data, and another on ImageNet, then experiment with few-shot learning approaches for fine-tuning or searching those networks using images from their Senegal dataset.  Also compare to using DINO and a nearest-neighbor search.  In all cases, they are using only cropped pixels, not whole images.

Find that the DINO-based approach outperforms all the other approaches, even with no fine-tuning.

<br/>**Wang H. When Segment and Track Anything Meets Wildlife Videos.  MS thesis, 2023.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Video](https://img.shields.io/badge/-Video-orange)

Propose and evaluate a pipeline ("MegaCutie") for segmenting and tracking animals from camera trap videos, using MD, SAM, and [Cutie](https://github.com/hkchengrex/Cutie).  Evaluate on data from the [PanAF](https://link.springer.com/article/10.1007/s11263-024-02003-z) dataset.  Overall SAM works well in this context; they report a Mask IoU > 0.85.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wang-2023-segmentation_986.jpg" width="500">


#### <i>Papers from 2022</i>

**Goward S. I Spy Through a Camera’s Eye: Divii in the Gwich’in Settlement Area. ARCTIC. 2022 Dec 15;75(4):510-5.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

This paper provides an overview of Dall sheep population monitoring using camera traps and aerial surveys in Canada.  Processed \~500k images through MD + Timelapse.


<br/>**WildEye.  MegaDetector Version 5 evaluation.  White paper, august 2022.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate MDv4, MDv5a, and MDv5b on ~43k images from the Okavango Delta.  For confidence thresholds from 0.05 to 0.25, find >99% animal precision for both MDv5a, and recall values ranging from 95% to 99%.  Overall end up favoring MDv5b with a threshold of 9.1, with 99.37% recall at 97.72% precision for animals, and 98.00% recall and 99.46% precision overall.  The compare this to MDv4 (97.94% recall and 95.9% precision for animals, 94.67% recall and 97.16% precision overall), and to humans (99.46% recall and 99.82% precision for animals, 93.39% recall and 99.87% precision overall).


<br/>**Thompson S, Hurley M, Roberts S, Lukacs P, Oates B, Mumma M. Camera-Based Estimation of Statewide Wolf Abundance in Idaho-2019–2021.  Interim Report, 2/28/22.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Captured 10M images per year (30M images total) from \~528 cameras during the summers of 2019, 2020, and 2021.  Captured both motion-triggers and time-triggered images, to support abundance estimation.  Estimated the statewide wolf population at 1500 individuals.

Used MDv4 (confidence threshold == 0.8) and Timelapse, which allowed them to eliminate 85% of images.  Evaluated MegaDetector on a subset of the data, and found that "MegaDetector found >99% of the wolves, elk, deer, bears, and moose that were located by humans".


<br/>**Muthoka JM, Antonarakis AS, Vrieling A, Fava F, Salakpi EE, Rowhani P. Assessing drivers of intra-seaso nal grassland dynamics in a Kenyan savannah using digital repeat photography. Ecological Indicators. 2022 Sep 1;142:109223.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They're assessing the relationship between weather, grazing, and grassland health.  Precipitation and weather data come from an in situ weather station, with gaps filled from CHIRPS.  Collected soil and herbaceous composition data from each site.  Collected time-triggered camera trap data to estimate some properties of vegetation (using [Phenopix](https://cran.r-project.org/web/packages/phenopix/index.html)) (a package that estimates vegetation properties from images), and to count grazers.  Used MD (likely either v3 or v4 based on the description) with a confidence threshold of 45% to detect animals.  Screenshots suggest they are using Timelapse.

Results show "...precipitation driving mainly early-season and in some cases mid-season flushing, temperature driving end-of-season senescence, and grazing influencing mid-season declines", but different grass species show different effect magnitudes.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/muthoka-2022_1000.jpg" width="500">


<br/>**Böhner H, Kleiven EF, Ims RA, Soininen EM. A semi-automatic workflow to process images from small mammal camera traps. Ecological Informatics. 2023 Jun 5:102150.**

Propose a workflow for camera trap image processing in R, somewhere between "best practices" and "a piece of code you can run":

* Rename images by camera (i.e., turn IMG_0001.JPG into something like camera_001_2019_04_03_12_21_10.JPG)
* Run an image classifier to produce per-class confidence values (the description is agnostic to what the classifier is)
* Check classifier accuracy on a subset of images and tune confidence thresholds
* Possibly fine-tune the classifier
* Do some manual classification, e.g. for error-prone species
* Post-processing and ecological analysis

They present a case study on camera trap data from Norway, from 92 camera traps, target species are small mammals (lemmings, voles, stoats, weasels).  Trained a six-class ResNet-50 classifier using TF via KerasR.  Splitting appears to have been random (not by camera), but this may matter less than usual here, because their cameras are enclosed in a metal box, so the background is very controlled (see below).  Resizing to ImageNet resolution probably also matters less here than it would for small mammals in typical camera traps.  

They found 99.3% accuracy on the 97.3% of images that were classified above a confidence threshold.  On data from a subsequent season, accuracy fell to 95.3% on existing cameras, and 90.7% on new cameras.

Code is [here](https://github.com/hannaboe/camera_trap_workflow).  Training images and trained model are [here](https://zenodo.org/record/7142734).

(Technically I summarized a biorxiv pre-print of this paper.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/bohner-2022_627.jpg" width="500">


<br/>**Anderson AK. Glacier’s Wildlife: A Noninvasive Investigation of a Canada Lynx Population and Wildlife Spatiotemporal Response to Recreation in a Popular National Park. MSc thesis, Washington State University; 2022.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate the relationship between human activity and wildlife behavior in Glacier National Park, including an analysis of the natural experiment during COVID closures.  "Using single-species occupancy models and coefficient of activity overlap methods, we found evidence that recreation affects the spatiotemporal ecology of many medium-large mammalian species in GNP. The influence of recreation was quite pronounced in some cases and highly variable among species, with both positive and negative associations between increased human recreation activity and species’ spatial and temporal responses. We recommend future studies focus on how these behavioral shifts may impact wildlife fitness to help managers understand the tradeoffs associated with increasing recreation on public lands."  

Used MegaDetector for separating animal/empty/human images.


<br/>**Marneweck CJ, Forehand CR, Waggy CD, Harris SN, Katzner TE, Jachowski DS. Nocturnal light-specific temporal partitioning facilitates coexistence for a small mesopredator, the eastern spotted skunk. Journal of Ethology. 2022 May;40(2):193-8.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Study spotted skunk activity in West Virginia; find that "spotted skunk activity shifted during moonlit nights, where overlap with all predators was reduced, suggesting avoidance of both predators and competitors."  Processed images to the species level using digiKam for some images, and Wildlife Insights for others.


<br/>**Clapham M, Miller E, Nguyen M, Van Horn RC. Multispecies facial detection for individual identification of wildlife: a case study across ursids. Mammalian Biology. 2022 Jun;102(3):921-33.**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Present the BearID individual ID pipeline for eight species of bear; indicate an average precision of >=9.1 across all eight species, and good transferability from a training species (Andean bears) to a new species (brown bears).  Images are handheld images from a variety of zoos. (So, technically not directly camera-trap-related, but close enough to include on this list.)

Their pipeline includes a face detector, a face orientation and cropping step ("bearchip"), a CNN-based feature encoder ("bearembed"), and a matching step ("bearsvm").

Code is [here](https://github.com/hypraptive/bearid).  Models are [here](https://github.com/hypraptive/bearid-models).

For more details about the underlying methodology, also see their earlier paper:

> Clapham M, Miller E, Nguyen M, Darimont CT. Automated facial recognition for wildlife that lack unique markings: A deep learning approach for brown bears. Ecology and evolution. 2020 Dec;10(23):12883-92.


<br/>**Stennett M, Rubenstein DI, Burghardt T. Towards Individual Grevy's Zebra Identification via Deep 3D Fitting and Metric Learning. arXiv preprint arXiv:2206.02261. 2022 Jun 5.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Presents a pipeline for individual zebra ID that combines detection (with MDv4), cropping, species classification (specifically zebra-or-not-zebra, from the AI for Earth species classification model), projection onto a 3D template, and embedding into a feature space for individual matching.  Used 148 images from a zebra-specific repository, plus 687 images from WCS camera traps.

Not directly related to camera traps, but so close that it seemed relevant to include here (uses LILA camera trap data and MDv4).  Code is [here](https://github.com/Lm0079/grevys-zebra-individual-identification).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/stennett-2022_763.jpg" width="500">


<br/>**Wang Y, Zhang Y, Feng Y, Shang Y. Deep Learning Methods for Animal Counting in Camera Trap Images. In 2022 IEEE 34th International Conference on Tools with Artificial Intelligence (ICTAI) 2022 Oct 31 (pp. 939-943). IEEE.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They propose two counting methods based on MDv4, and evaluate on iWildCam data.

The first method is basically some clever tricks they do with MDv4 results:

* For images with >8 boxes ("high-density images"), they observe that MD is less reliable, so they use a lower confidence threshold.
* For images with few boxes, they observe that prior to NMS, true positives tend to have more redundant boxes, so they use pre-NMS boxes to tune confidence thresholds.

Neat ideas!

The second method is an ensemble with a few different tricks:

* They use high-confidence MDv4 boxes to tune a bespoke Mask R-CNN model that they ensemble with MDv4
* They train a bespoke, dataset-specific binary classifier to eliminate additional false positives
* They're actually trying to acount animals in *sequences*, so they use some time heuristics to determine whether unique groups of animals have moved through the frame, in which case they add those numbers

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wang-2022_937.png" width="500">


<br/>**Cabon V, Bùi M, Kühne H, Seitz B, Kowarik I, von Der Lippe M, Buchholz S. Endangered animals and plants are positively or neutrally related to wild boar (Sus scrofa) soil disturbance in urban grasslands. Scientific reports. 2022 Oct 5;12(1):1-0.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Placed cameras at sites where they were also doing soil sampling.  Used MegaDetector to eliminate empty images, then calculated mean relative abundance index of boars from cameras at each site.  Concluded that soil disturbance by wild boars is not necessarily a threat to biodiversity; "grasshopper diversity, total richness, and richness of endangered and specialist species were positively related to [boar activity], as was sand lizard abundance."

Use MD to extract animal images.



<br/>**Hewitt MO, Karelus DL, Harveson LA, Martin RL, Harveson PM. Modeling habitat use and potential distribution of kit fox in the Trans-Pecos, Texas. The Journal of Wildlife Management. 2022 Nov;86(8):e22303.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Developed baseline occupancy maps for kit foxes in Texas, with covariate analysis (found that gentler slopes, lower elevations, shorter shrubs, and bare ground were positively correlated with use by kit fox).

Used what I believe was MDv3 with a 70% confidence threshold to process images in Timelapse.  At least three authors confirmed each kit fox detection.


<br/>**Leorna S, Brinkman T. Human vs. machine: Detecting wildlife in camera trap images. Ecological Informatics. 2022 Oct 27:101876.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

They look at the fundamental limits in object size that are detectable by humans and by MDv4, finding that human review can detect objects an order of magnitude smaller than MegaDetector, which in turn can detect objects an order of magnitude smaller than a camera trap's PIR sensor.  They are studying caribou in tundra areas that appear as tiny moving specks on the horizon.  IMO this figure is fantastic and summarizes the paper very nicely:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/leorna-2022-figure_1000.jpg" width="500">

Those caribou are really small!

Breaking the fourth wall with some thoughts that are outside the scope of the paper:

* It's likely that these tiny caribou-dots are easily detectable in a simple multi-frame ML, but will never be detectable by a traditional object detector, even with infinite resolution
* MDv5 can probably detect objects that are \~4x smaller in area than MDv4, but that minimum size is still far larger than humans can detect in multi-frame sequences.  So if the analysis from this paper were run again now, the size limit would have changed, but the qualitative conclusions would have been the same.
* When users are looking for small things near the lower size limit (not caribou-on-the-horizon small, but small), and you have more than \~2000 pixels on the long side of your images, it's often helpful to tile images (otherwise you're just throwing away pixels).  We have preliminary code for that [here](https://github.com/agentmorris/MegaDetector/blob/main/sandbox/tile_images.py).  This paper didn't explore that; the size limit would have changed had they tiled images, though the qualitative conclusions would have been the same.


<br/>**Hilton ML, Goessling JM, Knezevich LM, Downer JM. Utility of machine learning for segmenting camera trap timelapse recordings. Wildlife Society Bulletin. 2022 Sep;46(4):e1342.**

![Video](https://img.shields.io/badge/-Video-orange)

They develop a tool for finding regions of interest in camera trap videos, specifically for tortoises.  They show that their system finds 90% of sequences with tortoises, compared to 93% for student reviewers, and reduces the analysis from by about 75%.  

They trained  EfficientDet to find animals of interest, then fed the detections into MobileNet for confirmation that the animal is a tortoise.  Events are reviewed in a custom review application.  Training images are selected by hand to get an appropriate mix of lightning conditions and animal appearances.  It sounds like the segmentation study was run on locations that weren't included in training, though it's not explicitly stated ("To assess the segmentation performance of the animal detector, we segmented the recordings taken by overhead cameras in an eight-burrow pilot study...").

Code is available [here](https://github.com/hiltonml/camera_trap_tools).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/hilton-tortoise_576.jpg" width="500">


<br/>**Tabak MA, Falbel D, Hamzeh T, Brook RK, Goolsby JA, Zoromski LD, Boughton RK, Snow NP, VerCauteren KC, Miller RS. CameraTrapDetectoR: Automatically detect, classify, and count animals in camera trap images using artificial intelligence. bioRxiv. 2022 Jan 1.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describes the release of a family of PyTorch Faster R-CNN models - each categorizing images to a different level: species, families, classes - and an accompanying R package.  Code is available on [GitHub](https://github.com/TabakM/CameraTrapDetectoR).  A major motivating factor is improving support for the R community, so the R wrapper code is as important to the contribution as the model weights.

Used primarily NACTI data, with MegaDetector (probably v4) as an oracle, then augmented the dataset with manual annotations on some species from other datasets.  Total is 168 North American species.  Train/val split is ambiguous (re: whether splitting is random or by location).  Trained Faster R-CNN with a ResNet-50 backbone @ 408 x 307.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/cameratrapdetector_500.jpg" width="250">


<br/>**Jia L, Tian Y, Zhang J. Domain-Aware Neural Architecture Search for Classifying Animals in Camera Trap Images. Animals. 2022 Feb 11;12(4):437.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Used an LSTM to perform neural architecture search over candidate classification networks for camera trap images, targeting Jetson-friendly lightweight architectures.  Evaluated on Missouri Camera Traps and a subset of NACTI.  Splitting within each dataset was random, i.e. not by location.  Comparisons were primarily to other architecture search methods, not to other classification architectures.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/animals-12-00437-g001_500.jpg" width="250">


<br/>**Cunha F, dos Santos EM, Colonna JG. Bag of tricks for long-tail visual recognition of animal species in camera-trap images. Ecological Informatics. 2023 Sep 1;76:102060.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Evaluate several methods for handling class imbalance in camera trap images, and compare those methods over multiple architectures and multiple datasets, all with location-based splitting.  They find that most resampling techniques either don't help or just trade rare-class for common-class accuracy.

Evaluate on Snapshot Serengeti, Caltech Camera Traps, WCS Camera Traps, and Wellington Camera Traps.

Compared ResNet-50, MobileNetV3, EfficientNet-V2-B2, and Swin-S.  Among architectures, they find that [Swin Transformers](https://github.com/microsoft/Swin-Transformer) provide the best results, and made more of a difference than any of the resampling techniques.

For evaluation, they bin classes into rareness categories so that the evaluation isn't overwhelmed by common classes, and report class-averaged F1 score. 

Compare resampling, re-weighting, two-stage training (training the full network on the imbalanced dataset, and rebalancing just for classifier training), and multi-branch networks (training different branches/sub-networks with different class balancing schemes).  Found that basically none of these things helped rare classes without hurting common classes.

Also experimented with using MegaDetector v4 to crop prior to classification.  Found that this helped for CCT and WCT, but for SS and WCSCT, they had to resize images to get MD run in a reasonable amount of time, so they didn't end up with a ton of boxes, so the results were worse overall with MD cropping for SS and WCSCT.

(Technically I summarized an arxiv pre-print of this paper.)


<br/>**Fennell M, Beirne C, Burton AC. Use of object detection in camera trap image identification: Assessing a method to rapidly and accurately classify human and animal detections for research and application in recreation ecology. Global Ecology and Conservation. 2022 Jun 1;35:e02104.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Evaluate MegaDetector v4 on images of people and animals from recreational areas in Canada, find 99% precision @ 95% recall for humans, 95% precision @ 92% recall for animals, and estimated an overall reduction of 8.4x in the manual processing time for this dataset.  Also introduce their [open-source tool for blurring humans](https://github.com/WildCoLab/WildCo_Face_Blur) using MD results.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/1-s2.0-S2351989422001068-gr1_lrg_500.jpg" width="250">


<br/>**Stančić A, Vyroubal V, Slijepčević V. Classification Efficiency of Pre-Trained Deep CNN Models on Camera Trap Images. Journal of Imaging. 2022 Jan 20;8(2):20.**

Compare stock ImageNet-trained TF models wrt their ability to distinguish lynx images from non-lynx images, based on the closest-to-lynx-like classes that exist in the ImageNet taxonomy.  Evaluated on a dataset of \~300k images, of which 1630 have lynx.  Found that Inception v1 provides the best performance among stock models, but basically they were all bad.  Ensembling helped a little, but not enough to be useful.  Hence bespoke training is necessary, hence all the other papers in this survey.


<br/>**Pochelu P, Erard C, Cordier P, Petiton SG, Conche B. Weakly Supervised Faster-RCNN+ FPN to classify animals in camera trap images. In 2022 4th International Conference on Image, Video and Signal Processing 2022 Mar 18 (pp. 14-24).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Technically I read an older, open-access version: Pochelu P, Erard C, Cordier P, Petiton SG, Conche B. Weakly Supervised Faster-RCNN+ FPN to classify small animals in camera trap images.  I can't access the ICIVSP paper.

Use motion cues to create bounding boxes on probably animals, and use those boxes to train Faster-RCNN.  Evaluated on a small data set from PNG, plus Missouri Camera Traps.

Trained Faster R-CNN (ResNet-50 backbone) and RetinaNet. mAP was highest for RetinaNet, \~0.75.


<br/>**Vecvanags A, Aktas K, Pavlovs I, Avots E, Filipovs J, Brauns A, Done G, Jakovels D, Anbarjafari G. Ungulate Detection and Species Classification from Camera Trap Images Using RetinaNet and Faster R-CNN. Entropy. 2022 Feb 28;24(3):353.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Video](https://img.shields.io/badge/-Video-orange)

Evaluate on a dataset of \~8k videos from Latvia, and specifically trained models to find wild boar and deer (1128 annotated images in the test set).

Training data was a combination of \~10k annotations from the target domain (Latvia) (unknown whether camera locations are shared across training and test), augmented with deer and boar images from LILA.


<br/>**Santangeli A, Chen Y, Boorman M, Sales Ligero S, Albert García G. Semi-automated detection of tagged animals from camera trap images using artificial intelligence. Ibis.**

Train YOLOv3 to identify vultures with wing tags (1379 positive, 817 negative in their training set) in camera trap images from Namibia.  Found 95.1% precision @ 78.1% recall.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/ibi13099-fig-0001-m_500.jpg" width="250">


<br/>**Haucke T, Kühl HS, Hoyer J, Steinhage V. Overcoming the distance estimation bottleneck in estimating animal abundance with camera traps. Ecological Informatics. 2022 May 1;68:101536.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

(Technically I read the arXiv version with the same title.)

Highlight the role of area estimation in abundance estimation, and the role of distance estimation in area estimation.  Provide a good overview of how distance estimation is done today (in the rare cases where it's done): using markers (which are subject to occlusion) and post-hoc measurement of distances to the locations of observed animals.

They propose a calibration process using reference images collected at the time of setup (people holding pieces of paper that indicate the distance to the camera), then an estimation of animal locations based on calibration data and single RGB images (i.e., no stereo or range measurement hardware).  Depth estimation for individual animals uses MegaDetector to localize the animal and a RANSAC-based procedure for estimating the depth of pixels within each bounding boxes (constrained by the calibration data).

Project home page is [here](https://timm.haucke.xyz/publications/distance-estimation-animal-abundance).

Closely-related paper:

Johanns P, Haucke T, Steinhage V. Automated distance estimation for wildlife camera trapping. Ecological Informatics. 2022 Jun 26:101734.

...with [code](https://github.com/PJ-cs/DistanceEstimationTracking).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/distance-estimation-animal-abundance-figure1_1000.png" width="500">


<br/>**Nouzille CM. Mammal recolonization and recovery following the Woolsey Fire. University of California, Los Angeles, MSc thesis. 2022.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Examine mammal recovery after the [Woolsey Fire](https://en.wikipedia.org/wiki/Woolsey_Fire) in Southern California in 2018.  Found a complicated array of results: for example, at 40-54 weeks post fire, some species (e.g. striped skunks, mountain lions, opossums) were less likely to appear in burned areas, others (e.g. bobcats and gray foxes) were more likely to occur in burned areas, and some (e.g. mule deer and coyotes) showed no preference.  But they find that there is definitely a strong effect of fire that requires continued monitoring.

Used MegaDetector to isolate animal photos, which were uploaded to Zooniverse.


<br/>**Procko M. Right place, right time: large mammal spatiotemporal trends in and around a heavily recreated protected area (Doctoral dissertation, University of British Columbia). 2022.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at the effect of human recreational use on activity patterns of cougars, black bears, black-tailed deers, snowshoe hares, coyotes, and bobcats in a protected area in BC, including an analysis of the impact of COVID closures.  Found that hikers negatively impact bobcat habitat use, and vehicles negatively impacts black bear habitat use.  Found that detection rates for cougars went up during COVID, but decreased on re-opening.  Found that black bears became slightly more nocturnal in times/places of higher human activity.

Collected data from 58 camera traps, used MegaDetector to sort images into human/vehicle/animal/blank (in the context of the WildCo Lab image management system).


<br/>**Fennell MJ. Multispecies mammal monitoring in Cathedral Provincial Park (Doctoral dissertation, University of British Columbia). 2022.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Look at the impacts of recreational land use in Cathedral Provincial Park in BC on mammal habitat use, and estimate population density of an at-risk mountain goat.  Found "spatial co-occurrence between ungulates and recreation, suggesting that these species may be using people as a shield from predators or for nutritional subsidies, but did not see the predicted negative relationship between predators and humans, except for coyotes (Canis latrans). Temporally, all species other than cougars (...) had activity patterns significantly different from that of recreationists, suggesting stronger displacement in the temporal niche, while wolves (...) and mountain goats
showed significantly different use of on and off-trail habitat in time."

Deployed 45 camera traps, filtered with MDv4.1 and used WildCo-Faceblur to blur human images.  "Due to the immense number of human images captured, I used MegaDetector to automatically detect any images containing humans. Using a confidence threshold of 90% and manual visual confirmation, I classified all photos containing at least one human by the activity type."


<br/>**Zurita Mena MJ. Extending automatic animal classification in wildlife environments for native species in the Amazon.  Bachelor's thesis, Universidad San Francisco de Quito, 2022.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare Faster R-CNN (InceptionV2) (TF) and YOLOv5 for peccary detection on a dataset of \~8k bounding box annotations from Ecuador, find that YOLOv5 provides substantially higher mAP.

Use MegaDetector to filter an initial dataset of \~26k images, and I'm mostly sure the bounding boxes from MD were used subject to refinement in Roboflow.


<br/>**Bodesheim P, Blunk J, Körschens M, Brust CA, Käding C, Denzler J. Pre-trained models are not enough: active and lifelong learning is important for long-term visual monitoring of mammals in biodiversity research—Individual identification and attribute prediction with image features from deep neural networks and decoupled decision models applied to elephants and great apes. Mammalian Biology. 2022 Jun;102(3):853-75.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Technically not camera-trap-related, but close enough to include on this list.

They look at individual ID for elephants and great apes; they also explore using the same feature extraction network for other attributes (sex, age).  Propose the use of lifelong learning (i.e., periodically collecting new data) to accommodate changes in individual appearance and background.  First train a species-specific object detector (e.g. an ape face detector), then train a species-specific feature extractor, which can feed features into a variety of task-specific networks. 

Use the [ELPephants](https://ieeexplore.ieee.org/document/9022365) dataset for elephant re-ID (\~2k images total of 276 individuals).  (I looked briefly, but can't find a public link to the dataset.)  Trained an elephant head detector using YOLO (implicitly YOLOv1?) and a feature extractor using ResNet-50.  They do something similar for Asian elephants, but instead of using the elephant head extractor, they use MegaDetector, finding that MD "worked surprisingly well for both daytime and nighttime footage in our elephant dataset such that we did not need to carry out any additional training step with annotated elephant images."

Repeat the same set of steps for the gorilla datasets, using the same overall architecture but training different models.


<br/>**Vidondoa B, Glügeb S, Huberc L, Fischerc C, Le Grandd L. Animal detection and species classification on Swiss camera trap images using AI. In Bern Data Science Day (BDSD), Bern, 6 May 2022 2022 May 6. ZHAW Zürcher Hochschule für Angewandte Wissenschaften.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Just a conference poster introducing AI for animal detection to a new audience, but I'm shamelessly including it here because I want to show the great grid of difficult MD hits:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/vidondoa-2022_1000.jpg" width="500">


<br/>**Boyce P. Feral Horse Ecology in the Rocky Mountain Foothills of Alberta, Canada (Doctoral dissertation, University of Saskatchewan). 2022.**

![Ecology Paper](https://img.shields.io/badge/-Ecology_Paper-lightgrey)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Study feral horse ecology in Alberta using a combination of collar data and camera trap data.  Quantified band (group) size, sex ratios, home range, abundance (declining), and terrain/habitat preference.

Classified \~250k images manually in Timelapse, processed another \~750k with MegaDetector and MegaClassifier.


<br/>**Gao I, Sagawa S, Koh PW, Hashimoto T, Liang P. Out-of-Distribution Robustness via Targeted Augmentations. In NeurIPS 2022 Workshop on Distribution Shifts: Connecting Methods and Applications.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Not a paper about camera traps per se, rather about using data augmentation to make models more robust to significant distribution shifts.  iWildCam data is one of the datasets they use.  The augmentation they evaluate for iWildCam data is a copy-and-paste augmentation that segments animals and pastes them onto other cameras that have observed that species at least once.  Segmentation masks are generated by passing images through MegaDetector, then passing MD crops through DeepMAC.  Demonstrate a significant performance boost using this augmentation trick.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/gao-2022_1000.jpg" width="500">


<br/>**Corva DM, Semianiw NI, Eichholtzer AC, Adams SD, Mahmud MP, Gaur K, Pestell AJ, Driscoll DA, Kouzani AZ. A Smart Camera Trap for Detection of Endotherms and Ectotherms. Sensors. 2022 May 28;22(11):4094.**

![Video](https://img.shields.io/badge/-Video-orange)

Point out that PIR sensors require a 2.7C difference in temperature (compared to background) to detect an animal, which you don't really get from ecotherms.  They propose an AI-based trigger based on a mixture-of-Guassians approach to F/B segmentation, and also present a hardware implementation that includes solar power, supporting a peak power consumption of 5W.  If I'm reading correctly, capture is time-triggered (frequently), with the MoG approach being run frequently, and used to determine whether to store a video.  Intended for support small ectotherms (their sample images include, e.g., worms).


<br/>**Banerjee A, Dinesh DA, Bhavsar A. Perusal of Camera Trap Sequences Across Locations. In Pattern Recognition Applications and Methods: 10th International Conference, ICPRAM 2021, and 11th International Conference, ICPRAM 2022, Virtual Event, February 4–6, 2021 and February 3–5, 2022, Revised Selected Papers 2023 Jan 27 (pp. 152-174). Cham: Springer International Publishing.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a novel pipeline for camera trap image analysis, using a ViT for empty frame removal, [DETR](https://github.com/facebookresearch/detr) for detection (i.e., bounding box assignment), and Inception v3 for species classification.

Evaluate on Caltech Camera Traps.


<br/>**Park B, Kim J, Cho S, Kim H. Balancing Domain Experts for Long-Tailed Camera-Trap Recognition. arXiv preprint arXiv:2202.07215. 2022 Feb 15.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a novel architecture to (a) address class imbalance and (b) leverage sequence data via optical flow, for classifying camera trap data.  Use iWildCam data, which they break into "WCS-LT" (WCS Camera Traps long tail) and "DMZ-LT" (a dataset of \~4800 sequences from the Korean DMZ).  Propose a network that leverages optical flow and a mixture of experts for different domains (specifically, experts for day/night images).


<br/>**Riechmann M, Gardiner R, Waddington K, Rueger R, Leymarie FF, Rueger S. Motion vectors and deep neural networks for video camera traps. Ecological Informatics. 2022 May 13:101657.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Video](https://img.shields.io/badge/-Video-orange)

Propose the use of video analysis to trigger image capture, instead of PIR (assumes power is available, but storage and/or bandwidth are limited).  Good overview of the limitations of PIR triggering.  Compare differencing, MOG2, and H264 motion analysis as an initial screening stage, then YOLOv4 (training on public boxes from WCS Camera Traps) as a second stage.  Implementation tested on RPi.

Project home page is [here](https://dynaikon.com/trap/).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/1-s2.0-S1574954122001066-gr4_lrg_600.jpg" width="300">


<br/>**Gupta A, Chang T, Walker J, Letcher B.  Towards Continuous Streamflow Monitoring with Time-Lapse Cameras and Deep Learning.  Proceedings of ACM COMPASS 2022.**

Related to camera traps and deep learning, though maybe the only paper in survey not related to animals per se... rather, the cameras are monitoring streams where flow gauges are available, and models are trained either to predict absolute flow or to determine which of two images is higher-flow.  The relative ranking task can be trained using human annotations, and does not require gauge data.  Use ResNet-18 both both tasks.


<br/>**Rigoudy N, Benyoub A, Besnard A, Birck C, Bollet Y, Bunz Y, De Backer N, Caussimont G, Delestrade A, Dispan L, Elder JF. The DeepFaune initiative: a collaborative effort towards the automatic identification of the French fauna in camera-trap images. bioRxiv. 2022 Jan 1.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Describe a camera trap data management platform they're developing for a number of French institutions, including the data platform and the AI tools (which use MegaDetector for detection and a custom CNN for classification).

Use MDv4 for filtering and cropping, with a 0.9 confidence threshold.  Train EfficientNetB3 on MD crops for species classification.

Also trained an alternative YOLOv4 model based on MD boxes, for interactive inference in a GUI.

For individual images, they found the MD FN rate to be <10% for big things, 25% for small mammals, and a whopping 50% for birds (!).  These issues are addressed to some extent by using whole sequences, but it seems like MDv4 just failed on their birds, hopefully MDv5a is helping!

Found 95% classification accuracy on their validation set.

Project home page is [here](https://www.deepfaune.cnrs.fr/en/).

Code is [here](https://plmlab.math.cnrs.fr/deepfaune/software).


<br/>**Westworth SO, Chalmers C, Fergus P, Longmore SN, Piel AK, Wich SA. Understanding External Influences on Target Detection and Classification Using Camera Trap Images and Machine Learning. Sensors. 2022 Jul 19;22(14):5386.**

They look at the influence of several factors on ML detection of humans and animals in camera trap images: species, analyst performance, vegetation type, degree of occlusion, distance from the CT, time of day, target height, color of clothing (for human images), and orientation towards the camera.

To evaluate factors related to human detection, they did a controlled experiment where 15 participants walked by two cameras under various conditions.

Trained a bespoke model for human/animal detection, and ran it on the Conservation AI platform.

Found that increasing distance (over 10m) and occlusion showed adverse effects on detection probability.  Distance wasn't an issue below 10m.  Also found significant influences from species size and time of day (darkness).  Darker clothing colors negatively impacted the probability of human detection.


<br/>**Vélez J, McShea W, Shamon H, Castiblanco-Camacho PJ, Tabak MA, Chalmers C, Fergus P, Fieberg J. An evaluation of platforms for processing camera-trap data using artificial intelligence. Methods in Ecology and Evolution. 2023 Feb;14(2):459-77.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Compare four AI-enabled tools for camera trap data processing: Conservation AI, MegaDetector v4, MLWIC2, and Wildlife Insights.  Includes a general overview of what each tool is and what it does beyond AI, as well as some quantitative comparisons on three publicly-available datasets ([Orinoquía Camera Traps](https://lila.science/datasets/orinoquia-camera-traps/), [Snapshot Kgalagadi](https://lila.science/datasets/snapshot-kgalagadi), and [SWG Camera Traps](https://lila.science/datasets/swg-camera-traps)) and one private dataset from Montana.

Wrt animal detection results, MDv4 F1 varied from 0.87 to 0.96.  MLWIC2 F1 varied from 0.53 to 0.89.

Species-level results are a little too complicated to summarize here quantitatively, so I'll just paste their summary:

> "We found that species classifications from Conservation AI, MLWIC2 and Wildlife Insights generally had low to moderate recall. Yet, the precision for some species and higher taxonomic groups was high, and MegaDetector and MLWIC2 had high precision and recall when classifying images as either ‘blank’ or ‘animal’. These results suggest that most users will need to review AI predictions, but that AI platforms can improve efficiency of camera-trap-data processing by allowing users to filter their dataset into subsets (e.g. of certain taxonomic groups or blanks) that can be verified using bulk actions."


<br/>**Zualkernan I, Dhou S, Judas J, Sajun AR, Gomez BR, Hussain LA. An IoT System Using Deep Learning to Classify Camera Trap Images on the Edge. Computers. 2022 Jan;11(1):13.**

Assessed the feasibility of model optimization of image classifiers (on 66k images from UAE) for edge deployment; found that the best-performing architecture (Xception) achieved an F1 of .87 prior to optimization for edge deployment, but optimization reduced the average F1 to 0.7, and had an even more extreme effect on rare classes (F1 0.18).  80/20 train/test split appears to have been based on images, not sequences or locations.


<br/>**Berry P. Automated species identification for camera trapping in the Iona Skeleton Coast Trans-Frontier Conservation Area (Doctoral dissertation, Namibia University of Science and Technology).**

Used off-the-shelf YOLOv3 for detecting animals, then train Inceptionv3 @ 299x299 to classify crops.  Used \~4k images from Etosha NP in Namibia.


#### <i>Papers from 2021</i>

**Gimenez, O., Kervellec, M., Fanjul, J.B., Chaine, A., Marescot, L., Bollet, Y. and Duchamp, C., 2021. Trade-off between deep learning for species identification and inference about predator-prey co-occurrence: Reproducible R workflow integrating models in computer vision and ecological statistics. arXiv preprint arXiv:2108.11509.**

Trained a custom CNN to identify lynx in a study of \~60k images.  Train/val split appears to have been by image ("we selected at random 80% of the annotated images for each species in the Jura study site for training,
and 20% for testing."), and they report validation accuracy, but they also report accuracy on a location unseen during training, where they see significant performance falloff ("Overall, our model trained on images from the Jura study site did poorly at correctly predicting species on images from the Ain study site").

Code is [here](https://github.com/oliviergimenez/computo-deeplearning-occupany-lynx).


<br/>**Pantazis O, Brostow GJ, Jones KE, Mac Aodha O. Focus on the positives: Self-supervised learning for biodiversity monitoring. InProceedings of the IEEE/CVF International Conference on Computer Vision 2021 (pp. 10583-10592).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Explore self-supervised representation learning for camera trap data when labels aren't available, but time and location are (which describes basically every unlabeled camera trap dataset).

For unsupervised learning, they compare sequence-based selection (learning representations that make images from the same sequence map to similar features), context-based selection (learning representations that capture similarity based on arbitrary metadata, in practice time and location), a baseline method that assumes no metadata, and an oracle that assumes labels.

Evaluate on Caltech Camera Traps, Island Conservation Camera Traps, Snapshot Serengeti, and Masai Mara Camera Traps (classifiers are trained and tested within each dataset).  For all datasets other than Snapshot Serengeti, locations are shared across train and test.  Use a ResNet-18 backbone for all experiments, which they train via self-supervised training, then they train a linear classifier with class labels (so class labels are never used for deep training).  Find substantial benefit to self-supervised pre-training (compared to ImageNet-initialized weights), generally finding that the context-based selection works best among the self-supervised methods, with a boost of around 5% top-1 accuracy relative to no pre-training.

Code is available on [GitHub](https://github.com/omipan/camera_traps_self_supervised/).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/pantazis-2021_1000.jpg" width="500">


<br/>**Norouzzadeh MS, Morris D, Beery S, Joshi N, Jojic N, Clune J. A deep active learning system for species identification and counting in camera trap images. Methods in Ecology and Evolution. 2021 Jan;12(1):150-61.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Take an active learning approach to adapting species classification models to new species distributions; describe an architecture that uses a large embedding model (trained infrequently) and a small classification model (trained frequently), along with active learning selection strategies. Though only in a simulated active learning environment, they show the same results on Snapshot Serengeti with 14.1k labels as was previously achieved with 3.2M labels.  Classification is run on MegaDetector crops and whole images; they demonstrate significantly better results on crops.

(Disclosure: I'm an author on this paper.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/arashactivelearning_1000.jpg" width="500">


<br/>**Staab J, Udas E, Mayer M, Taubenböck H, Job H. Comparing established visitor monitoring approaches with triggered trail camera images and machine learning based computer vision. Journal of Outdoor Recreation and Tourism. 2021 Sep 1;35:100387.**

Proposed automated counting of human activities in recreational areas based on a custom CNN.  Tested in a nature reserve in Germany.  Compared manual counts, pressure-sensor-based counts, and camera-based counts (with cameras placed at entry points).  Annotated 250 images for each of three cameras with the number of humans visible or implied, and the direction of motion.  Used what I believe to be off-the-shelf YOLOv3 for automation, but did not try to train it to recognize direction.

Find that the pressure sensor correlates well with human observation.  Find high correlation between YOLOv5 and manual evaluation of images, and good-but-not-perfect correlation between image-based counts and manual/pressure-based counts.

Highlight some of the challenges of using cameras that aren't related to AI: ethical issues, but also theft ("all cameras were stolen before the end of our monitoring phase").

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/staab-2021_1000.jpg" width="500">


<br/>**Örn F. Computer Vision for Camera Trap Footage: Comparing classification with object detection.  Uppsala University, independent thesis.  June 2021.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Compare DesneNet201, YOLOv3, and MegaDetector v4 for empty/animal/human classification.  Work with \~15k images from the [INTERACT](https://eu-interact.org/) network of Arctic-ish cameras.  Used MDv4 with a threshold of 0.8.  MDv4 achieved the highest performance overall, although the report includes a good summary of cases where MDv4 struggled.


<br/>**Auer D, Bodesheim P, Fiderer C, Heurich M, Denzler J. Minimizing the Annotation Effort for Detecting Wildlife in Camera Trap Images with Active Learning. INFORMATIK 2021. 2021.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Based on a study of camera trap locations in Germany, they demonstrate that an active learning approach can train location-specific blank/non-blank models that may outperform MegaDetector for those locations.  In short: location-specific models outperform MegaDetector in the regions where MegaDetector performs worse overall.  In this scenario, they also found that having separate models for day- and night-time images yields better performance.


<br/>**Kutugata M, Baumgardt J, Goolsby JA, Racelis AE, Kutugata M, Racelis AE, Baumgardt J, Goolsby A. Automatic Camera Trap Classification Using Wildlife-Specific Deep Learning in Nilgai Management. Journal of Fish and Wildlife Management, 2021.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train a model primarily to find nilgai in a dataset from Texas (2.5M images, which they reduce to 120k to oversample nilgai).  Split into 85/5/10 train/val/test, but don't clarify how images are split; the language loosely implies that splitting is random, i.e. locations and even sequences *may* be split across train/val/test.  With that caveat, they achieve a .85 F1 for nilgai, and somewhere in the 0.8-0.9 range for most classes.  Test on Caltech Camera Traps, demonstrate severe falloff in performance.  Code and trained weights are [available](https://github.com/mkutu/Nilgai).


<br/>**Cunha F, dos Santos EM, Barreto R, Colonna JG. Filtering Empty Camera Trap Images in Embedded Systems. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition 2021 (pp. 2438-2446).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Compare classifiers (MobileNetV2-224, MobileNetV2-320, EfficientNet-B0, and EfficientNet-B3) and detectors (SSDLite+MNetV2, EfficientDet-D0) for blank elimination; find that for comparable training volumes, detectors substantially outperform classifiers even after controlling for latency.  However, when the cost of annotation is taken into account, classifiers approach detector performance at much lower latency.  Assessed latency on a Raspberry Pi, compared performance on Snapshot Serengeti and Caltech Camera Traps.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/cunha-2021_1000.jpg" width="500">


<br/>**Choiński M, Rogowski M, Tynecki P, Kuijper DP, Churski M, Bubnicki JW. A first step towards automated species recognition from camera trap images of mammals using AI in a European temperate forest. In International Conference on Computer Information Systems and Industrial Management 2021 Sep 24 (pp. 299-310). Springer, Cham.**

Evaluate YOLOv5l on 2700 images from Poland.  Cross-validation appears to have been based on images, not sequences or locations.  Achieve an F1 of 0.85, express optimism about YOLOv5.  Code is [available on GitHub](https://gitlab.com/oscf/trapper-species-classifier).


<br/>**Yang DQ, Li T, Liu M, Chen B.  A systematic study of the class imbalance problem: Automatically identifying empty camera trap images using convolutional neural networks.  Ecological Informatics. 2021 June 10.**

(I only have access to the abstract for this one, YMMV.)

They look at the impact of high blank rates in camera trap data sets when training classifiers; conclude that this imbalance doesn't mess things up too much when the empty rate is between 10% and 70%, but recommend over/undersampling when the empty rate exceeds 70%.


<br/>**Yang DQ, Tan K, Huang ZP, Li XW, Chen BH, Ren GP, Xiao W. An automatic method for removing empty camera trap images using ensemble learning. Ecology and Evolution. 2021 May 2.**

Compare methods for blank elimination using a data set of 270k images (90k sequences) from China, with an empty fraction of 78%.  Train/val split is done based on capture events, but not locations.  Trained AlexNet, InceptionV3, and ResNet-18, and ensembled them together post-hoc.  Propose three schemes (ensembling methods) that they suggest could be presented to users as different precision/recall tradeoffs, and present results as "% of empty images removed given a % of false negatives" (huzzah!).  Different schemes yield % empty removed (% false negatives) as 51% (0.7%), 58% (1.1%), and 77.5% (2.5%).  Repeat the analysis at the event level (huzzah!) and those numbers become 40% (0.2%), 49% (0.6%), and 71% (1.6%).  Found substantial falloff in accuracy when transferring to Snapshot Serengeti.


<br/>**Miao Z, Liu Z, Gaynor KM, Palmer MS, Yu SX, Getz WM. Iterative human and automated identification of wildlife images. Nature Machine Intelligence. 2021 Oct;3(10):885-95.**

Propose an active learning approach for species classification, evaluated on a dataset of 630k images from Mozambique.  Train/val split is by sequence, not by location.  Most of the paper is about active learning sampling strategies and confidence thresholding approaches.   Report 88% "automatic" accuracy, which they roughly define as automating high-confidence predictions (78% of their test data).


<br/>**Whytock RC, Świeżewski J, Zwerts JA, Bara-Słupski T, Koumba Pambo AF, Rogala M, Bahaa-el-din L, Boekee K, Brittain S, Cardoso AW, Henschel P. Robust ecological analysis of camera trap data labelled by a machine learning model. Methods in Ecology and Evolution. 2021 Jun;12(6):1080-92.**

![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Train a species classifier on 347k images from various locations in Central Africa.  Train/test split is on *locations* (huzzah!), and they also have a clean test set from new locations (double-huzzah!).  They train ResNet-50 in fast.ai .

Results summary (on the test set): "Top one accuracy for the overall machine learning model was 77.63% and top five accuracy was 94.24%. ... After aggregating labels of similar species that were frequently mis-classified by the model into a reduced set of 11 classes, top one and top five accuracies increased to 79.92% and 95.99%, respectively." ... "To achieve a top one balanced accuracy of 90% or more for the overall model, a threshold of ≥70% confidence was required and >25% of the data were discarded."

They also compared to Wildlife Insights, found that for the WI classifier "with a threshold of 70% confidence (i.e. excluding labelled images below 70% confidence), top one balanced accuracies for 16 of the 27 classes were >90% and a further five were >75% ... Top one balanced accuracies for the remaining seven classes ranged from 50% to 70%".

IMO the most interesting part of this paper is that they compute species richness, activity patterns for four focal species, and occupancy models, and basically show that ML-generated results are as good as expert-generated results.  I.e., for a lot of applications, maybe all of this labeling of every single image is overkill.


<br/>**Shepley A, Falzon G, Meek PD, Kwan P. Automated Location Invariant Animal Detection In Camera Trap Images Using Publicly Available Data Sources. Ecology and Evolution, March 2021.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Demonstrate that including images from Flickr and iNaturalist can train reasonable detectors for camera trap images when infused with some camera trap data.  Collected hyena, rhino, and pig images from Flickr and iNat, as well as from WCS CT, Snapshot Serengeti, Missouri CT, and NACTI.

The paper does not include details about how the 90/10 train/val split works for the camera trap data (it's pretty self-explanatory for the Flickr/iNat data).  The implication is random splitting at the image level, but it turns out this won't be a limitation, since their real evaluation is on out-of-domain data (Snapshot Serengeti).  They train models on Flickr/iNat data alone, and camera trap data alone, then use an active-learning-like approach to sample camera trap images to add to the training set (the assumption is that you have gobs of camera trap data, but want to minimize training complexity).  Train on everything but Snapshot Serengeti, evaluate on Snapshot Serengeti.

Show very good results generalizing from Flickr/iNat to Snapshot Serengeti (better than when generalizing from models trained on camera trap data alone), propose that this is likely due to higher intra-dataset variability for Flickr/iNat data.

Show additional benefit (when transferring to Snapshot Serengeti) when adding some camera trap data (still from non-Snapshot-Serengeti data).


<br/>**Curry R, Trotter C, McGough AS. Application of deep learning to camera trap data for ecologists in planning/engineering – can captivity imagery train a model which generalises to the wild?. In 2021 IEEE International Conference on Big Data (Big Data) 2021 Dec 15 (pp. 4011-4020). IEEE.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Attempt to train a model to detect Scottish wild cats with extremely high recall, which also detects other animals, but with a higher tolerance for false negatives outside of the species of interest.  Also attempt to train on captive images, from three cameras in a single enclosure.  Also generated non-wildcat images from iNat 2018, using MegaDetector as a filter.  A small test set (1k images, 42 wildcats) was collected from a camera trap survey.

Used MegaDetector for cropping, then compared a variety of architectures and ensembles for classification.  Found that "The most promising combination found during the research is the use of MegaDetector to identify the location of animals in imagery, DeepMAC to subsequently segment those images, and a trio of image classification models (DenseNet201, MobileNet and ResNet152V2) with two classes (Wildcat and Not Wildcat) to classify those images. An ensembled score, calculated through a Best Accuracy vote, provided the best overall system. This classified Wildcat with 54.8% accuracy and has an overall model accuracy of 81.6% against the Wild test set."

Conclude that this approach (using captive wildcat images to train a model that will be deployed on wild images) is promising, but not yet ready for prime time.


<br/>**Vargas-Felipe M, Pellegrin L, Guevara-Carrizales AA, López-Monroy AP, Escalante HJ, Gonzalez-Fraga JA. Desert bighorn sheep (Ovis canadensis) recognition from camera traps based on learned features. Ecological Informatics. 2021 May 29:101328.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Specifically interested in finding desert bighorn sheep (DBS), so they compare classifiers trained as (a) DBS vs. no animal (binary), (b) DBS vs. other animal (binary), and (c) DBS vs. everything else (binary), as well as a multiclass classifier (six animal classes + empty).

Compare several CNN architectures for feature generation (chose ResNet50), then compared several classical ML approaches (via Weka) for classification (i.e., they aren't using a typical fully-connected last layer with softmax for classification).  Train on \~18k images from 5 cameras in Mexico, plus supplementary data from public sources (LILA+iNat).  Splitting appears to be by image, not by location or sequence.

Find the best results from the SVM, with around 99% accuracy for the binary problems (with or without public data, though results were improved with public data), and  around 90% for the multiclass problem.


<br/>**Whytock RC, Suijten T, van Deursen T, Świeżewski J, Mermiaghe H, Madamba N, Mouckoumou N, Zwerts JA, Pambo AF, Bahaa-el-din L, Brittain S. Real-time alerts from AI-enabled camera traps using the Iridium satellite network: A case study in Gabon, Central Africa. Methods in Ecology and Evolution. 2021 Nov 13.**

Modify a Bushnell camera to include a LoRa radio and a WiFi SD card, so it can communicate with a nearby base station ("smart bridge").  The base station is a Raspberry Pi that receives images over WiFi, runs a TF Lite model trained using Auto ML (elephant/human/other), and sends alerts (with images) over Iridium.   They indicate that they got \~85% accuracy from their on-board model.

Ran a field test in Africa for about 2.5 camera-months, spread over five sites.  571 of 814 alerts were sent successfully, with a median latency of 7.35 minutes.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/whytock-2021_800.jpg" width="400">


#### <i>Papers from 2020</i>

**Evans BC, Tucker A, Wearn OR, Carbone C. Reasoning About Neural Network Activations: An Application in Spatial Animal Behaviour from Camera Trap Classifications. In Joint European Conference on Machine Learning and Knowledge Discovery in Databases 2020 Sep 14 (pp. 26-37). Springer, Cham.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Data is 47 cameras from Borneo ("publicly available at a later date").  Use MD (maybe v3, based on the date?) to filter and crop, and train CNNs on crops.  Split train/val based on location.  Train a ResNet-50-v2 architecture for species classification.

But the paper isn't about species classification; that was all just to get network activations they can feed into a graphical, time-series model they use for longer-term prediction of presence and multi-species interactions.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/evans2020.JPG" width="250">


<br/>**Ahumada JA, Fegraus E, Birch T, Flores N, Kays R, O’Brien TG, Palmer J, Schuttler S, Zhao JY, Jetz W, Kinnaird M. Wildlife insights: A platform to maximize the potential of camera trap and other passive sensor wildlife data for the planet. Environmental Conservation. 2020 Mar;47(1):1-6.**

![Wildlife Insights](https://img.shields.io/badge/-Wildlife_Insights-darkgreen)

Not a methods paper, rather a high-level description of the WI platform, so a bit of an outlier on this list.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wildlife-insights-paper-thumb_1000.jpg" width="500">


<br/>**Greenberg S. Automated Image Recognition for Wildlife Camera Traps: Making it Work for You. Technical Report, University of Calgary. 2020 Jan 12.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)

Advice for ecologists on the AI landscape for camera trap images, along with a terminology overview.  Encourages some skepticism about averaged results presented in the literature, particularly wrt generalization (models don't generalize well) and species balance (high accuracy on average leaves room for very low accuracy on some species).  Highlights a Timelapse-based workflow for accelerated review with AI-based blank elimination (using on MegaDetector).


<br/>**Tabak MA, Norouzzadeh MS, Wolfson DW, Newton EJ, Boughton RK, Ivan JS, Odell EA, Newkirk ES, Conrey RY, Stenglein JL, Iannarilli F, Erb J, Brook R, Davis A, Lewis J, Walsh D, Beasley J, VerCauteren K, Clune J, Miller R. Improving the accessibility and transferability of machine learning algorithms for identification of animals in camera trap images: MLWIC2. Ecology and Evolution, September 2020.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train a species classification model and a blank/non-blank model on NACTI images.  Resample so that no class has more than 100,000 images.  For the evaluation on NACTI data train/val split appears to be random (i.e., locations and sequences may appear in train and val), but this turns out not to be an issue, because they also include analyses on Caltech Camera Traps, ENA24, Missouri Camera Traps, and a dataset from Saskatchewan for species classification; and from Wellington Camera Traps, Snapshot Serengeti, and Snapshot Karoo for blank/non-blank classification.

Use ResNet-18 for both the species classification and blank/non-blank models.

On the out-of-sample datasets for species classification, find around 50% accuracy on average for all but the Saskatchewan data (91%).  For the blank/non-blank, find >90% accuracy on all three out-of-sample datasets.  I.e., blank/non-blank generalizes well from NACTI to even very different datasets (like Snapshot Karoo), but species classification generalizes poorly to even pretty similar datasets (like Missouri Camera Traps).


<br/>**Carl C, Schönfeld F, Profft I, Klamm A, Landgraf D. Automated detection of European wild mammal species in camera trap images with an existing and pre-trained computer vision model. European Journal of Wildlife Research. 2020 Aug;66(4):1-7.**

Evaluated the pretrained [Faster-RCNN on InceptionResNetv2 from TF Hub](https://tfhub.dev/google/faster_rcnn/openimages_v4/inception_resnet_v2/1) on a small dataset (110 images) from Germany.  Found 94% detection accuracy, and 71% species classification accuracy (with reasonable class mapping applied).  The number of blank images isn't specified, but they report 100% accuracy on blank detection.

If this result holds for larger datasets, that's amazing!

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/schonfeld-2020_1000.jpg" width="500">


<br/>**Egna N, O'Connor D, Stacy-Dawes J, Tobler MW, Pilfold N, Neilson K, Simmons B, Davis EO, Bowler M, Fennessy J, Glikman JA, Larpei L, Lekalgitele J, Lekupanai R, Lekushan J, Lemingani L, Lemirigishan J, Lenaipa D, Lenyakopiro J, Lesipiti RL, Lororua M, Muneza A, Rabhayo S, Ranah SMO, Ruppert K, Owen M. Camera settings and biome influence the accuracy of citizen science approaches to camera trap image classification. Ecology and evolution. 2020 Nov;10(21):11954-65.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Assess the factors that influence volunteer annotation accuracy for camera trap images.  Not actually about ML, but highly relevant to ML, and a great analysis for someone to repeat for machine-classified images.  

Aggregate existing annotations for Snapshot Serengeti, Wildwatch Kenya, and AmazonCam Tambopata, all from Zooniverse.  Compare non-expert plurality vote to an expert assessment.  Where expert and volunteer annotations disagreed, the expert provided a subjective assessment of the most likely reason the image was difficult.

Found volunteer accuracies of 83% for WWK, 93% for ACT, and 98% for SS.  For one site, found that the most common reason for errors (both missed animals and incorrect classification) was that the animal was off in the distance; for another site, found that the most common reason for errors was that the animal was only partially visible.  Distance was not an issue for the ACT dataset, which had a very limited field of view.

They note that the dataset with the lowest accuracy (WWK) did not have an "I don't know" option, which may have led to volunteers clicking "empty" when an animal was only partially visible.

(Tagging as "LILA" because it uses Snapshot Serengeti data, though it's unclear in this case whether they pulled these from LILA, or directly from Zooniverse/UMN.)


<br/>**Winners of the [DrivenData / AI for Earth ML competition](https://www.drivendata.co/blog/wildlife-serengeti-winners/) (2020)**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Not exactly a paper, but it belongs here somewhere.  This competition allowed training on several seasons of Snapshot Serengeti, but tested on a previously-unreleased season that competitors never saw.  The winning entry showed 98%/99% precision/recall on empty images, and 86% species classification accuracy on single-species images.  All evaluation was at the sequence level.  Code is [here](https://github.com/drivendataorg/hakuna-madata/tree/09cebae07d668751f364b7da3a6c46afdb804253/1st%20Place) for the winners and [here](https://github.com/drivendataorg/hakuna-madata/) for the top N entries.  The winners used a weighted ensemble of classifiers (EfficientNet B1, EfficientNet B3, SE-ResNext50).


<br/>**Shashidhara BM, Mehta D, Kale Y, Morris D, Hazen M. Sequence Information Channel Concatenation for Improving Camera Trap Image Burst Classification. arXiv preprint arXiv:2005.00116. 2020 Apr 30.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Show that using information from a three-image-burst improves the AUC by around 20% on new camera sites, for blank/non-blank classification.  Consider both the situations where you have stable camera deployments (so splitting train/val by sequences is appropriate) and where you want to generalize to new cameras (so train/val should be split by location).  Evaluate on Wellington Camera Traps.

Found that ResNet-152 outperformed other architectures as a single-image baseline.

Propose a few methods for capturing change information in each sequence, using OpenCV's MOG2 background/foreground segmenter for image sequences, and an optical flow implementation.  Each of those produces an additional motion channel, and in a three-image burst, you could prepare multidimensional CNN inputs with basically any combination of those motion channels and the RGB channels from each image.  The paper compares several of those combinations.

Find that sequence models outperform baseline significantly, with the "throw everything in" model (images+MOG2+flow, 13 channels total) performing best when splitting train/val by sequence, and the flow+MOG2 (without any raw image data!) performing best when splitting by location.

(Disclosure: I'm an author on this paper.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/shashidhara-2020_947.jpg" width="500">


<br/>**Beery S, Wu G, Rathod V, Votel R, Huang J. Context r-cnn: Long term temporal context for per-camera object detection. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition 2020 (pp. 13075-13085).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a novel detection architecture that takes advantage of both short-term (sequence) and long-term (stationary camera for weeks or months) temporal context.

Build on top of Faster R-CNN (with a Resnet-101 backbone), but use only the output from the Faster R-CNN region proposal network, not the classification and refinement stages.  Instead, they take the proposed boxes from the RPN, and add a bunch of context/memory features to refine and classify boxes.  Before training the final prediction network, the Faster R-CNN backbone is frozen (using either COCO only or a bit of the new training set), and feature banks are generated for all images in a long window (up to a month) and a short window (basically the current sequence), with much more detailed per-box features used in the short window.

Evaluate on Snapshot Serengeti and Caltech Camera Traps, using the public bounding boxes and labels, along with some MD-generated boxes, as training data.  Split train/val based on location.

Find that their method (Context R-CNN) significantly outperforms the single-frame baseline on both data sets (mAP @ 0.5 IoU improvement of 19.5% on CCT and 17.9% on SS) (!).  Also compare to simpler methods, e.g. a majority vote over high-confidence single-frame detections provides no improvement at all over the single-frame detector, none of which are competitive with the Context R-CNN result.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/beery-2020.png" width="500">


<br/>**Beery S, Liu Y, Morris D, Piavis J, Kapoor A, Joshi N, Meister M, Perona P. Synthetic examples improve generalization for rare classes. IEEE Winter Conference on Applications of Computer Vision 2020 (pp. 863-873).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose the use of synthetic data (rendered from 3D animal models) to bolster training data for rare classes.  Evaluate on Caltech Camera Traps (splitting by location), and use Unity and AirSim as synthetic environments.  Also compare to generating synthetic images by putting synthetic (rendered) animals on real (empty) camera trap backgrounds.  See a significant increase in accuracy on the rare classes with even 120 simulated images, with a minimal decrease in accuracy on other classes.  Do not see the same benefit (in fact see a negative impact) from just oversampling the rare classes in training.  See substantial benefit to significant variation in pose/lighting/model when generating the simulated images.

(Disclosure: I'm an author on this paper.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/beery-simulation-2020_1000.jpg" width="500">


<br/>**Shahinfar S, Meek P, Falzon G. “How many images do I need?” Understanding how sample size per class affects deep learning model performance metrics for balanced designs in autonomous wildlife monitoring. Ecological Informatics. 2020 Mar 19:101085.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Examine the effect of training set size (varying from 10 to 1000 per class) on data from Snapshot Australia, Snapshot Serengeti, and Snapshot Wisconsin.  Train/test split appears to be by image, not by location or sequence, but highlight this in discussion (evaluation is limited to the scope of stationary cameras).  Also compare a variety of architectures and hyperparameters.

Overall, performance improves logarithmically until around 500 images per class, after which there is no significant benefit in their scenario.  Got the best classification performance from DenseNet-161.


<br/>**Schneider S, Greenberg S, Taylor GW, Kremer SC. Three critical factors affecting automated image species recognition performance for camera traps. Ecology and evolution. 2020 Apr;10(7):3503-17.**

Evaluate species classification performance on around 47k images from Canada (around 9k empty).  Experiment with validation within and across locations.  When validating within locations, DenseNet201 provides the highest accuracy (95.6%, F1=.79), with slightly higher accuracy from an ensemble.  See substantial falloff when moving to new locations (down to 71% accuracy, F1=0.7 from the ensemble).

Also look at how performance varies across classes, highlight the impact of class imbalance, and find that they need to group species into classes to get at least 1000 images per class before they hit an average of 95% recall at the class level.


<br/>**Greenberg S. Automated Image Recognition for Wildlife Camera Traps: Making it Work for You. Research report, University of Calgary: Prism Digital Repository; 2020.**

Ecologist-facing overview of terminology, opportunities, challenges, tools, and hype in the space of AI for camera traps.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/greenberg_recognition_2020_1000.jpg" width="500">


<br/>**Wei W, Luo G, Ran J, Li J. Zilong: A tool to identify empty images in camera-trap data. Ecological Informatics. 2020 Jan 1;55:101021.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Present a non-ML technique that uses edge detection and frame-to-frame differencing to identify animals.  Test on 30k images from SS and 25k images from a private data set.  Compare results to MLWIC, report 87% (85%) accuracy on animal (no-animal) images.  Have slightly separate pipelines for foggy images, as reported by the user.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/wei2019.jpg" width="500">


<br/>**Falzon G, Lawson C, Cheung KW, Vernes K, Ballard GA, Fleming PJ, Glen AS, Milne H, Mather-Zardain A, Meek PD. ClassifyMe: a field-scouting software for the identification of wildlife in camera trap images. Animals. 2020 Jan;10(1):58.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Present a thick-client tool ("ClassifyMe") that allows a menu of Yolov2-based models.  Five models are provided out of the gate, trained primarily on open data sets (Snapshot Serengeti, Caltech Camera Traps, Snapshot Wisconsin).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/classifyme_699.jpg" width="500">


#### <i>Papers from 2019 and earlier</i>

**Devost E, Lai S, Casajus N, Berteaux D. FoxMask: a new automated tool for animal detection in camera trap images. BioRxiv. 2019 May 17:640037.**

Propose a background subtraction approach for blank elimination, based on within-sequence background subtrction.  Evaluated on 14.5k images of arctic fox dens.  

Not exactly ML, but kudos to them for doing this in 2019.

Code is [here](https://github.com/edevost/foxmask).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/devost-2019_784.jpg" width="500">


<br/>**Janzen M, Ritter A, Walker PD, Visscher DR. EventFinder: a program for screening remotely captured images. Environmental monitoring and assessment. 2019 Jun;191(6):1-0.**

Describe a thick-client tool (EventFinder) for eliminating empty images, using background subtraction and color histogram comparisons.

"The automated classification, on average, reduced the data requiring human input by 90.8% with an accuracy of 96.1%, and produced a false positive rate of only 3.4%."

Software available [here](http://cs.kingsu.ca/~mjanzen/CameraTrapSoftware.html).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/eventfinder_1000.jpg" width="500">


<br/>**Yousif H, Yuan J, Kays R, He Z. Animal Scanner: Software for classifying humans, animals, and empty frames in camera trap images. Ecology and evolution. 2019 Feb;9(4):1578-89..**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

"We developed computer vision algorithms to detect and classify moving objects to aid the first step of camera trap image filtering—separating the animal detections from the empty frames and pictures of humans."

"For those cameras with excessive empty frames due to camera malfunction or blowing vegetation automatically removes 54% of the false-triggers sequences without influencing the human/animal sequences. We achieve 99.58% on image-level empty versus object classification of Serengeti dataset." Validation split appears to be by sequence, not by location.

Divide the image into 736 blocks compute HOG features, diff these features to find moving regions, connect adjacent moving regions to find candidate moving objects.

Then use some color histogram features to separate clearly-bogus candidates (i.e., false positives on "is this moving at all?") from plausible moving-object candidates.

Then use AlexNet-96 to classify candidate regions into moving person, moving animal, or moving background. Training data is \~460k images.

Code released as a GUI (Windows and Linux versions) and a command-line tool (not source) [here](https://figshare.com/s/cfc1070ca5a9bdda4cd8).

Data available on LILA as [Missouri Camera Traps](http://lila.science/datasets/missouri-camera-traps).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/ece34747-fig-0004-m_1000.jpg" width="500">


<br/>**Tabak MA, Norouzzadeh MS, Wolfson DW, Sweeney SJ, VerCauteren KC, Snow NP, Halseth JM, Di Salvo PA, Lewis JS, White MD, Teton B. Machine learning to classify animal species in camera trap images: Applications in ecology. Methods in Ecology and Evolution. 2019 Apr;10(4):585-90.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

"We trained machine learning models using convolutional neural networks with the ResNet-18 architecture and 3,367,383 images to automatically classify wildlife species from camera trap images obtained from five states across the United States."

They tested on smaller data sets from Canada (5900 images) and Tanzania (Snapshot Serengeti, just used for testing *detection* models).

98% top-1 accuracy on US images, 82% top-1 accuracy on Canada images, 94% detection accuracy on Tanzania images.

28 species, operated on images @ 256x256. 10% test set held out from the \~3M images. Trained in TF, based on ResNet-18. Collapsed species with \<2000 images into taxonomic groups, built a separate group-level model. They had lots of pigs, so they trained a separate pig/non-pig model. So that's three models total. I believe "empty" was a class in both the species- and group-level models, i.e. they did not train a separate detector.

Cross-validation was by sequence, not by location.

Data available on LILA as [North American Camera Trap Images](http://lila.science/datasets/nacti).


<br/>**Miao Z, Gaynor KM, Wang J, Liu Z, Muellerklein O, Norouzzadeh MS, McInturff A, Bowie RC, Nathan R, Yu SX, Getz WM. Insights and approaches using deep learning to classify wildlife. Scientific reports. 2019 May 31;9(1):8137.**

Train a custom CNN for African wildlife, achieve 87.5% accuracy on a dataset of 111k images.  Trained VGG-16 on data from Gorongosa NP, compared to ResNet-50; found slightly higher accuracy with ResNet-50.Explore [Grad-CAM](https://github.com/jacobgil/pytorch-grad-cam) for visualizing activations, and explore class relationships within the embedding space.


<br/>**Giraldo-Zuluaga JH, Salazar A, Gomez A, Diaz-Pulido A. Camera-trap images segmentation using multi-layer robust principal component analysis. The Visual Computer. 2019 Mar;35(3):335-47.s**

Focus on foreground/background segmentation; compare both preprocessing techniques (e.g. histogram equalization) and foreground/background decomposition techniques (primarily focusing on multi-layer robust PCA).  Use a dataset of ~1000 images, report f-measures (I believe at the <i>pixel</i> level) in the neighborhood of 0.75, but the train/val split is unclear.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/heriberto_2017_1000.jpg" width="500">


<br/>**Schneider S, Taylor GW, Linquist S, Kremer SC. Past, present and future approaches using computer vision for animal re-identification from camera trap data. Methods in Ecology and Evolution. 2019 Apr;10(4):461-70.**

![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Excellent literature review (not a technical paper) on what species people have done automated individual ID for (not for camera traps), with an eye toward eventually supporting camera traps. Includes this awesome figure, and an equally-awesome table that goes with it:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image23_1000.jpg" width="500">


<br/>**Glover-Kapfer P, Soto-Navarro CA, Wearn OR. Camera-trapping version 3.0: current constraints and future priorities for development. Remote Sensing in Ecology and Conservation. 2019 Sep;5(3):209-23.**

Not specifically focused on machine learning, but an excellent global survey (258 researchers) on the use of camera traps, with a nod toward a "camera trap 3.0" vision that includes some degree of automation.  If you're wondering after reading the title what "camera trap 2.0" was, they use that to refer to the curret, digital generation of camera traps.  In many ways this paper is a great reminder to computer vision folks that as important as machine learning is, there are 1000 other things that ecologists think about when they think about advances in camera trap technology, including durability, theft prevention, and connectivity.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/glover-kapfer.jpg" width="500">


<br/>**Beery S, Van Horn G, Perona P. Recognition in terra incognita. In Proceedings of the European conference on computer vision (ECCV) 2018 (pp. 456-473).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Not primarily about building awesome models, rather about showing how performance falls off catastrophically at new locations.

Data a subset of [Caltech Camera Traps](http://lila.science/datasets/caltech-camera-traps), available on LILA.

<a name="willi2018"></a><br/>**Willi M, Pitman RT, Cardoso AW, Locke C, Swanson A, Boyer A, Veldthuis M, Fortson L. Identifying animal species in camera trap images using deep learning and citizen science. Methods in Ecology and Evolution. 2019 Jan;10(1):80-91.**

Datasets: Snapshot Serengeti (7M), Camera CATalogue (0.5M), Elephant Expedition (0.5M), Snapshot Wisconsin (0.5M)

Models were all ResNet-18 trained in TF.

Whole-image classification for empty separation, species classification.

"We did not directly (i.e., without transfer-learning) apply models trained on one dataset to another dataset even if the identification of empty images is the same task."

Incorporated into a live experiment on Zooniverse; if annotators agreed with model, image was retired early (i.e., with fewer annotators).

"To process all experiment-eligible capture events, 49% fewer annotations by citizen scientists were required. Accounting for the non-eligible subjects for which the model supplied no opinion and thus were processed by the standard logic, 43% fewer annotations were needed to retire all images."

Cross-validation was by sequence, not by location.

Code and models available [here](https://conservancy.umn.edu/handle/11299/199818).

Data available as thumbnails (330x330) [here](https://conservancy.umn.edu/handle/11299/199819).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/mee313099-fig-0002-m_1000.jpg" width="500">


<br/>**Norouzzadeh MS, Nguyen A, Kosmala M, Swanson A, Palmer MS, Packer C, Clune J. Automatically identifying, counting, and describing wild animals in camera-trap images with deep learning. Proceedings of the National Academy of Sciences. 2018 Jun 19;115(25):E5716-25.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

They use VGG for detection (97% on a 50/50 rebalanced data set), an ensemble for identification (95% top-1 and 99% top-5), and an ensemble for counting (where they are running the ensemble as a classifier where the outputs are bins). Train their main networks from scratch on Snapshot Serengeti (~1.2M sequences), but also present experiments to simulate cases where Snapshot-Serengeti-sized training data is not available; in those experiments, they transfer from ImageNet.

Code and models available [here](https://github.com/Evolving-AI-Lab/deep_learning_for_camera_trap_images).

Cross-validation was by sequence, not by location.  Results should be interpreted in the context of a network of stationary cameras (like Snapshot Serengeti).

(Tagging as "LILA", though this is a gray area, since this paper predates LILA and was critical to the creation of LILA.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/pnas.1719367115fig01_793.jpg" width="500">


<br/>**Loos A, Weigel C, Koehler M. Towards automatic detection of animals in camera-trap images. In 2018 26th European Signal Processing Conference (EUSIPCO) 2018 Sep 3 (pp. 1805-1809). IEEE.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train on Snapshot Serengeti (1.9M sequences, 3.2M images, 48 species), compare YOLOv2 and SSD. Created a new detection project @ Zooniverse, sourced 33k boxes on 17k images, then did random splits (kept sequences within a split, but did not use location information in drawing their split). Created a set of 300 empty images.

Evaluate with a normalized version of mAP they call nAP that normalizes to handle class imbalance (I didn't read into the details), results look like:

(Tagging as "LILA", though this is a gray area, since the paper predates LILA, but LILA is how one would find the data now.)

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image21.png" width="250">


<br/>**Schneider S, Taylor GW, Kremer S. Deep learning object detection methods for ecological camera trap data. In 2018 15th Conference on computer and robot vision (CRV) 2018 May 8 (pp. 321-328). IEEE.**

Compares Faster-RCNN and Yolo v2 on the gold-standard Snapshot Serengeti data (\~4.5k images with bound boxes, 11 species with enough for them to count) and another data set they call "Reconyx Camera Trap" (Panama, Netherlands) (7k images, but only 946 images w/bounding boxes).

Both architectures used ResNet 101 backbones, pre-trained on COCO, fine-tuned only the last layer.

They didn't specify their splitting procedure, ergo I assume sequences may have been split across train/val.

Their evaluation metrics are "accuracy" (class accuracy only evaluated on true positives) and "IOU", which I believe is being defined as something like "average IOU for all super-threshold detections", where a total miss is given an IOU of 0.0.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/image22.png" width="250">


<br/>**Villa AG, Salazar A, Vargas F. Towards automatic wild animal monitoring: Identification of animal species in camera-trap images using very deep convolutional neural networks. Ecological informatics. 2017 Sep 1;41:24-32.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

"Snapshot Serengeti ... 225 camera-traps ... more than one million sets of pictures ... 48 animal species ... highly unbalanced ..., e.g., zebra class has 179683 images and the striped polecat (zorilla) only 29. In this work only 26 classes were selected for classification."

Best results came from ResNet-50, but architecture wasn't the main variable here. They played with a bunch of different data set permutations, re: balancing and manual segmentation/cropping, which (not surprisingly) helped. Generally somewhere around 60% top-whatever in the base data set, up to around 90% top-whatever in a segmented subset.

(Tagging as "LILA", though this is a gray area, since the paper predates LILA, but LILA is how one would find the data now.)


<br/>**Tack JL, West BS, McGowan CP, Ditchkoff SS, Reeves SJ, Keever AC, Grand JB. AnimalFinder: A semi-automated system for animal detection in time-lapse camera trap images. Ecological Informatics. 2016 Nov 1;36:145-51.**

Not a machine learning approach; they use edge detection to find deer, tune their detector specifically for this application, and don't make claims that this will generalize to lots of species.  In fact just one paragraph of this paper is spent on technical methods.

The reason this paper is exciting, and the reason I include it here, is that this is the only paper I'm aware of (as of 11/2019) that evaluates a semi-automated system for its performance relative to manual annotation on very-high-level tasks, i.e. not just the image classification metrics that we carry over from the computer vision community.  Sometimes it's easy to get so into our machine learning that we forget that <i>ecologists don't care about annotated images</i>; they care about, e.g., population distributions.  So this paper compares methods not on image-level accuracy, but on, e.g., "site-days with at least one detection" and "model-averaged abundance".  They also specifically report on the time saved by a semi-automated approach: "AnimalFinder saved 14.8 h (~1 h per 4400 images) of manual review time compared to the manual-only method."  

Reporting on domain-relevant metrics is a great aspirational goal for all papers in this space!

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/animalfinder.jpg" width="500">


<br/>**Chen G, Han TX, He Z, Kays R, Forrester T. Deep convolutional neural network based species recognition for wild animal monitoring. In 2014 IEEE international conference on image processing (ICIP) 2014 Oct 27 (pp. 858-862). IEEE.**

Use a motion-based approach (on sequences) to get a loose ROI, then compare bag-of-words-based and CNN-based approaches to classifying those ROIs. CNN is custom (three layers). Report accuracies in the neighborhood of 35% on 20 classes. Data is publicly available, though not linked in the paper.


<br/>**Yu X, Wang J, Kays R, Jansen PA, Wang T, Huang T. Automated identification of animal species in camera trap images. EURASIP Journal on Image and Video Processing. 2013 Dec;2013(1):1-0.**

Maybe the dawn of the field? I can't find much before 2013. Use SIFT and cLBP features, fed into an SVM.  Manually cropped ROIs, classified those crops.  Cross-validation used random splitting.  82% accuracy on 18 classes.  Dataset is 7000 crops from a variety of forest ecosystems.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/yu.jpg" width="500">


### LILA-only (non-camera-trap) papers

This section tracks papers that use data from LILA, but don't have anything to do with camera traps.  This section is basically me overloading the use of this document to track things I want to track.  This section will likely migrate to another document at some point.

<br/>**Carion N, Gustafson L, Hu Y-T, Debnath S, Hu R, et al. SAM 3: Segment Anything with Concepts. White paper, 2025.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

[WCS Camera Traps](https://lila.science/datasets/wcscameratraps/) is used as part of the training data for SAM3.


<br/>**Wu L, Jinma Y, Wang X, Yang F, Xu F, Cui X, Sun Q. Amur Tiger Individual Identification Based on the Improved InceptionResNetV2. Animals. 2024 Aug 9;14(16):2312.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Individual ID](https://img.shields.io/badge/-Individual_ID-purple)

Use [ARTW](https://lila.science/datasets/atrw) data to train a two-stage (detection then classification) process for individual tiger ID.  Train YOLOv5 (they don't say which YOLOv5) to detect body components (head, flank, etc.), then train InceptionResNetV2 to classify individuals (so they treat this as a closed-set re-ID problem).  Found that with large data sets (O(thousands)), deep embeddings (MiewID, MegaDescriptor) perform best, but for small data sets (<500 images), local methods (particularly ALRE-ID) perform best.


<br/>**Algasov A, Nepovinnykh E, Eerola T, Kälviäinen H, Stewart CV, Otarashvili L, Holmberg JA. Understanding the Impact of Training Set Size on Animal Re-identification. arXiv preprint arXiv:2405.15976. 2024 May 24.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Compare a variety of re-ID methods (Hotspotter, ALFRE-ID, MiewID, TransReID, MegaDescriptor, and BioCLIP), not so much for absolute accuracy, but rather for their relative sensitivity to training set size.  Evaluate on Seal ID, Whale Shark ID, Grevy's Zebra ID, a giraffe dataset from SDZ, and Beluga ID.


<br/>**Harley AW, You Y, Sun A, Zheng Y, Raghuraman N, Liang S, Chu WH, You S, Dave A, Tokmakov P, Ambrus R. TAG: Tracking at Any Granularity.  Draft, 2024.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Video](https://img.shields.io/badge/-Video-orange)

Train a transformer (a pretty big one, with 285M parameters) for object tracking in video based on a variety of datasets.  Evaluate on a different (and also diverse) collection of datasets, including [NZ Thermal Imaging](https://lila.science/datasets/new-zealand-wildlife-thermal-imaging/).

[project home](https://adamharley.com/tag/index.html), [code](https://github.com/aharley/tag)


<br/>**Senatore S, Albamonte G, Falcone G. Remote Glacier Monitoring Through Semantic Fusion of Geographic and Contextual Data. Preprint, 2024.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train a segmentation model on [HKH Glacier Mapping](https://lila.science/datasets/hkh-glacier-mapping), propose the combination of this segmentation model with semantic information from other sources to analyze glacier change in the HKH region.


<br/>**Turri V, Morrison K, Robinson KM, Abidi C, Perer A, Forlizzi J, Dzombak R. Transparency in the Wild: Navigating Transparency in a Deployed AI System to Broaden Need-Finding Approaches. In 2024 ACM Conference on Fairness, Accountability, and Transparency 2024 Jun 3 (pp. 1494-1514).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Evaluate ML transparency in the context of a case study on Wildbook; in the process of that case study, they trained a MiewID-based beluga identifier using [Beluga ID](https://lila.science/datasets/beluga-id-2022/) data.


<br/>**Norinder U, Lowry S. Predicting Larch Casebearer damage with confidence using Yolo network models and conformal prediction. Remote Sensing Letters. 2023 Oct 3;14(10):1021-33.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Train a classify the level of moth damage in UAV images, using a [private dataset from the Swedish Forest Agency](https://skogsdatalabbet.se/delning_av_ai_larksackmal/) and the [Forest Damages - Larch Casebearer](https://lila.science/datasets/forest-damages-larch-casebearer/) dataset on LILA.  Use YOLOv5s-cls for classification, detection is outside the scope of this paper.


<br/>**Yang X, Burghardt T, Mirmehdi M. Dynamic curriculum learning for great ape detection in the wild. International Journal of Computer Vision. 2023 May;131(5):1163-81.**

![MegaDetector](https://img.shields.io/badge/-MegaDetector-aa4444)
![LILA](https://img.shields.io/badge/-LILA-4444aa)
![Video](https://img.shields.io/badge/-Video-orange)

Propose an iterative process for co-training a student-teacher network pair for detecting apes in video.  Primarily leverage the PanAF dataset, but also evaluate on out of domain datasets: Boxes on Bees, Snapshot Serengeti, COCO, and PASCAL-VOC.  Compare their method to MDv5 on Snapshot Serengeti, though they note that it's not apples-to-apples, since their method is specifically about bootstrapping from relatively small datasets.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/yang-apes-2024_1000.jpg" width="500">


<br/>**Le VA, Reddy V, Chen Z, Li M, Tang X, Ortiz A, Nsutezo SF, Robinson C. Mask Conditional Synthetic Satellite Imagery. arXiv preprint arXiv:2302.04305. 2023 Feb 8.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Evaluate the use of synthetic segmentation labels to train an overhead image segmenter, using [Chesapeake Land Cover](https://lila.science/datasets/chesapeakelandcover).  Find that a model trained on their synthetic data performs similarly to a model trained on real data.

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/le-2024-lcm_1000.jpg" width="500">


<br/>**Rolf E, Malkin N, Graikos A, Jojic A, Robinson C, Jojic N. Resolving label uncertainty with implicit posterior models. arXiv preprint arXiv:2202.14000. 2022 Feb 28.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a method for training models (particularly segmenters, but they also explore text classification) based on probabilistic (not just noisy, but uncertain) labels, particularly labels that are provided at a lower resolution than the training resolution.  Benchmark by training a segmenter on [Chesapeake Land Cover](https://lila.science/datasets/chesapeakelandcover) using only NLCD labels as a prior.

Code is [here](https://github.com/estherrolf/implicit-posterior).

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="media/rolf-2022-uncertainty_863.jpg" width="500">


<br/>**Bondi E, Koster R, Sheahan H, Chadwick M, Bachrach Y, Cemgil T, Paquet U, Dvijotham K. Role of human-AI interaction in selective prediction. In Proceedings of the AAAI Conference on Artificial Intelligence 2022 Jun 28 (Vol. 36, No. 5, pp. 5286-5294).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Look at the influence on human labelers in a hybrid human/AI system re: varying degrees of feedback about the AI component's decisions, in particular the decision to defer a specific datum to human expertise.  Their method is not necessarily focused on camera traps of ecology, but they work with Snapshot Serengeti data, specifically in the context of blank/non-blank determination.


<br/>**Pochelu P. Ensembles of Deep Neural Networks distributed and parallel for the energy industry. Doctoral dissertation, Université de Lille, France, 2022.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose methods for ensembling models for a variety of environmental applications.  For the chapter focused on biodiversity, they use a private dataset from PNG containing 5.4k images of 25 taxa, as well as [Missouri Camera Traps](https://lila.science/datasets/missouricameratraps).  Use background subtraction to get an approximate object mask that's used as a weak label for detector training.


<br/>**Wang P, Cai Z, Yang H, Swaminathan G, Vasconcelos N, Schiele B, Soatto S. Omni-detr: Omni-supervised object detection with transformers. In Proceedings of the IEEE/CVF conference on computer vision and pattern recognition 2022 (pp. 9367-9376).**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a method for using fully-, partially-, and un-labeled images for detector training.  Use a variety of datasets not related to wildlife, but also use [Boxes on Bees and Pollen](https://lila.science/datasets/boxes-on-bees-and-pollen) for training.

Code is [here](https://github.com/amazon-science/omni-detr).


<br/>**Jakuschona N, Niers T, Stenkamp J, Bartoschek T, Schade S, Cardoso A. Evaluating image-based species recognition models suitable for citizen science application to support European invasive alien species policy.  EC JRC white paper, 2022.**

I'm <i>really</i> stretching the definition of this section, which already stretches the definition of this page, by including this paper; it <i>mentions</i> LILA data, but actually the reason I include it is that it's a rare (unique?) legit use of the model formerly known as the [AI for Earth Species Classification API](https://github.com/agentmorris/speciesclassification).

They evaluate the use of AI models to support classifying invasive species in citizen science images from Europe.  Survey a variety of models (available as open weights or via APIs), including models designed for camera traps, aquatic cameras, and handheld cameras.  Compare accuracy on a dataset of ~1k images of ~96 known invasive species provided by the JRC.

Breaking the fourth wall for second: to my enormous surprise, not only did they include the AI for Earth Species Classification API in their evaluation, they found it to be by far the most accurate model: 

* On gold standard images: "Microsoft AI for Earth [Species Classification API] still provides the highest accuracy with 83.33%. Second in terms of the user observations is the iNaturalist model with 70.18%. ... In third place for the observations is Plant.id (65.38%), followed by iNaturalist Competition (64.34%) and Flora Incognita (60.49%). These models performed way better with golden standard images than with user observations. The Pl@ntNet API (52.56 %) performed as good as with the golden standard images, but still has a lower accuracy than the other models.

* On a larger dataset of images with more variable quality: "Again, Microsoft AI for Earth (78.89%) has the highest accuracy followed by the model from Plant.id (70.97%) and Flora Incognita (66.67%). Next, we have the iNaturalist API with 65.68% followed by iNaturalist Competition (62.12%). ... The lowest percentage of images were correctly identified by Pl@ntNet API (54.44%) and NIA (41.16%).

A short version of this report is available as:

> Niers T, Stenkamp J, Jakuschona NP, Bartoschek T, Schade S. Benchmarking Invasive Alien Species Image Recognition Models for a Citizen Science Based Spatial Distribution Monitoring. AGILE: GIScience Series. 2022 Jun 10;3:10.

All the repos relevant to this work are forked [here](https://github.com/EibSReM).


<br/>**Jain A, Lee K, Swaminathan G, Yang H, Schiele B, Ravichandran A, Dabeer O. ComplETR: Reducing the cost of annotations for object detection in dense scenes with vision transformers. arXiv preprint arXiv:2209.05654. 2022 Sep 13.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Propose a detection framework "designed to explicitly complete missing annotations in partially annotated dense scene datasets", leveraging the high probability of objects being similar within an image.  Trained by sampling a subset of boxes from fully-annotated training images, then fine-tune on a per-dataset basis on partially annotated images, then depending on your workflow, maybe you're done, or maybe you train an off-the-shelf detector.  Evaluate on a variety of datasets, included here because one of those datasets is [Boxes on Bees and Pollen](https://lila.science/datasets/boxes-on-bees-and-pollen).


<br/>**Hammond P. Life on the ground: the behavioural ecology of risk and terrestriality in primates.  Doctoral dissertation, University of Oxford, 2022.**

![LILA](https://img.shields.io/badge/-LILA-4444aa)

Look at the relationship between behavior and predation fear in primates, primarily in Mozambique, but also in a number of other sites across Africa, using a variety of methods (including camera traps).  Included on this list because it looks like the actual data records for Snapshot Kruger, Snapshot Mountain Zebra, and Snapshot Karoo were retrieved from LILA, presumably coupled with spatial metadata that was obtained directly from the Snapshot Safari program (this is consistent with acknowledgments in the text).


### Papers I know exist, and I have access to, and plan to read

#### Papers from 2026

##### Ecology papers

##### Technical methods papers

*Cowans A, Lambin X, Hare D, Sutherland C. Improving the integration of artificial intelligence into existing ecological inference workflows. Methods in Ecology and Evolution. 2026 Feb;17(2):228-37.*

* Kim JY, Woo H, Kim TS, Jang GS, Choi J, Lee Y. A regional deep learning baseline for camera-trap wildlife detection in South Korean forests. Ecological Informatics. 2026 Nov 12:104148.

* Chen H, Qiu F, Kulsum U, Zhang C, Bohnett E, Lyu H, Tian S, Lamichhane BR, Stow D, Lewison R, An L. Deep learning-based monitoring and spatiotemporal analysis of wildlife and human activities using camera trap imagery. European Journal of Wildlife Research. 2026 Oct;72(5):122.

* Hu X, Lyu J, Liu J, Liu Y, Zuffi S, An L, Goetz S. SAM 3D Animal: Promptable Animal 3D Reconstruction from Images in the Wild. arXiv preprint arXiv:2605.07604. 2026 May 8.

* Xu N, Dong Y, Zi J, Xia Y, Ma Z, Chen F. Automatic re-identification of terrestrial mammals using deep learning and camera trap images. Global Ecology and Conservation. 2026 Apr 22:e04223.

* Nanduri N, Ogundare J, Anderson G. Intra-African Geographic Domain Shift in Wildlife Camera Trap Species Classification: A Comparative Study of Supervised and Zero-Shot Foundation Models. bioRxiv. 2026:2026-06.

* Raes N, de Bruijn F, Ezzaki-Chokri K. Mainstreaming High-Throughput Biodiversity Monitoring Using AI in the BMD Project. Biodiversity Information Science and Standards. 2026 Dec 1;10:e225534.

* Lee QY. Workflow for processing video clips from camera deployed in forest.  Undergraduate project report, Nanyang Technological University.

* Carro F. Animal species identified from camera trap pictures located in Doñana applyng automatic procedures (ARISE speciesnet) of BMD project. Global Biodiversity Information Facility Data Set. 2026:20318.

* Fergus P. From Hosted Service to Field-Owned Infrastructure: Open, Self-Hosted Real-Time Camera-Trap Alerting with Regional Open-Weight Models. arXiv preprint arXiv:2611.18751. 2026 Nov 11.

* Rosenberg B, Zhou M, Wolf N, Mathis MW, Harris BP, Mathis A. Individual identification of brown bears using pose-aware metric learning. Current Biology. 2026 Feb 2;36(3):645-59.

* Aamir M, Shin S, Muramatsu N, Wijers M, Patel A, Loveridge A, Markham A. WildDepth-v2: A Synchronized RGB--LiDAR--Radar Dataset and Benchmark for Metric Depth, Motion, and Tracking of Wildlife. arXiv preprint arXiv:2610.31123. 2026 Oct 22.

* Fergus P. Standing on Open Shoulders: Regional Fine-Tuning of Open-Weight Camera-Trap Models for UK Wildlife with Modest Data and Compute. arXiv preprint arXiv:2610.32573. 2026 Oct 23.

* Tabak M. WildObserve: Camera-trap image review software that learns species labels during annotation. biorxiv, 2026.

* Vallabhajosyula MS, Molakalmuru GG, Khuvis S, Karthikeyan N, Freeman N, Garcia C, Stubbs J, Plale B, Ramnath R. From HPC to Edge: A Web-Based Workflow for AI Model Testing and Deployment. InProceedings of the Practice and Experience in Advanced Research Computing 2026: Resilient Roots+ Empowered Communities 2026 Jul 26 (pp. 1-5).

* Alencar L, Cunha F, dos Santos EM. Advancing Biodiversity Monitoring by Integrating Multimodal AI Models into Camera Trap Workflow. Journal of the Brazilian Computer Society. 2026 Apr 15;32(1):677-89.

* Salako J, Gordon K, Jeantet L. Annotation-Efficient Object Detection of Endangered Western Leopard Toads in Camera Trap Imagery for Assessing Wildlife Tunnel Use. In Third Workshop on Computer Vision for Ecology, 2026.

* McMurry S, Goldstein B, Alyetama M, Kays R. Automated Parameter Estimation for Camera Trap Density Models Using Computer Vision-Enhanced Distance Sampling. bioRxiv. 2026 Jun 16:2026-06.

* Magaldi, H., d’Audiffret, T., Akomo-Okoue, E.F., Amarasekaran, B., Anderson, N., Auger, C., Cappelle, N., Cornélis, D., Cornette, R., Deschner, T. and Dubus, G., 2026, August. DeepForestVisionV2: Ecology-Driven Taxonomy Expansion for Camera-Trap Monitoring in African Tropical Forests. In International Conference on Pattern Recognition (pp. 252-265). Cham: Springer Nature Switzerland.

* Wasmuht D, Brookes O, Schall M, Palencia P, Beirne C, Burghardt T, Mirmehdi M, Kühl H, Arandjelovic M, Pottie S, Bermant P. The sa-fari dataset: Segment anything in footage of animals for recognition and identification. InProceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition 2026 (pp. 21679-21689).

* Alharbi QM. Benchmarking and Adapting Open-Vocabulary Object Detection on Near-IR Camera-Trap Imagery (Master's thesis, University of Idaho). 2026.

* Chemery C, Edelhoff H, Bothmann L. Beyond Off-the-Shelf Models: A Lightweight and Accessible Machine Learning Pipeline for Ecologists Working with Image Data. arXiv preprint arXiv:2601.15813. 2026 Jan 22.

* Santamaría Pabón JD, Isaza Narváez CV, Giraldo Zuluaga JH. WildIng: A Wildlife Image Invariant Representation Model for Geographical Domain Shift.

* Penton CE, Macdonald JM, Nabulwad S, Nabulwad T, Nabarlambarl R, Nabarlambarl-Billis S, Guymala A, Guymala A, Guymala A, Nabulwad A, Namarnyilk M, Smith E, Ernst C, Mason E-M, Stevens A, Nabarlambarl D, Robinson CJ. Reimagining artificial intelligence applications for Indigenous-led community-based wildlife monitoring: Insights from biodiversity surveys in the Warddeken Indigenous protected area in northern Australia. Conservation Science and Practice, June 2026.

* Li W, Mirmehdi M, Burghardt T. Visual-textual Dermatoglyphic Animal Biometrics: A First Case Study on Panthera tigris. arXiv preprint arXiv:2512.14878. 2025 Dec 16.

* Santamaria JD, Isaza C, Giraldo JH. WildIng: A Wildlife Image Invariant Representation Model for Geographical Domain Shift. arXiv preprint arXiv:2601.00993. 2026 Jan 2.

* Jeon S, Tian H, Wang L, Mai Z, Bakshi V, Hou J, Zhang P, Chowdhury A, Gu J, Chao WL. Lessons and Open Questions from a Unified Study of Camera-Trap Species Recognition Over Time. arXiv preprint arXiv:2603.20509. 2026 Mar 20.

* Garthen P, Mudragada HS, Schwarz S, Edelhoff H, Steinbauer MJ, Peters W, Kuecuekaytekin K, Bothmann L. Distance-based population density estimates from camera traps: Strong impact of technical choices in automated pipelines. Ecological Informatics. 2026 Mar 12:103682.

* Meyers, L., Potlapally, A., Chen, Y., Long, M., Berger-Wolf, T., Subramoni, H., Megret, R. and Rubenstein, D., 2026. Tracking Phenological Status and Ecological Interactions in a Hawaiian Cloud Forest Understory using Low-Cost Camera Traps and Visual Foundation Models. arXiv preprint arXiv:2603.07817.

* Aamir M, Muramatsu N, Shin S, Wijers M, Jhong J, Hou X, et al. WildDepth: A Multimodal Dataset for 3D Wildlife Perception and Depth Estimation. arXiv preprint. 2026 Mar 17.

* Veazey L, Latty C, Chapman Z, Hollmen TE. Applying computer vision to accelerate monitoring and analysis of bird incubation behaviors: a case study using common eider nest camera footage. Remote Sensing in Ecology and Conservation. 2026 Feb;12(1):21-37.

* Shahabaz A, Toczydłowska J, Gula R, Theuerkauf J, Sarkar S. From Relative to Metric: Calibrating AI-based Monocular Depth Learning Models for Distance Sampling in Wildlife Monitoring Applications. Available at SSRN 5537631.

* Zhang M, Yao JX, Wu RH, Li XW, Ren GP, Xiao W, Yang DQ. Reannotation-Free Automatic Recognition Methods for Empty Camera Trap Images Based on MegaDetector Optimization. Animals. 2026 Aug 20;16(16):2609.

#### Papers from <= 2025

##### Ecology papers

##### Technical methods papers

* Liu Z, Burghardt T. Long-tailed Species Recognition in the NACTI Wildlife Dataset. arXiv preprint arXiv:2510.21657. 2025 Oct 24.

* Markoff H, Galaktionovs J. Zero-Shot Wildlife Sorting Using Vision Transformers: Evaluating Clustering and Continuous Similarity Ordering. arXiv preprint arXiv:2510.14596. 2025 Oct 16.

* Markoff H, Galaktionovs J. Hierarchical Re-Classification: Combining Animal Classification Models with Vision Transformers. arXiv preprint arXiv:2510.14594. 2025 Oct 16.

* Mounir R, Shahabaz A, Gula R, Theuerkauf J, Sarkar S. Towards automated ethogramming: Cognitively-inspired event segmentation for streaming wildlife video monitoring. International journal of computer vision. 2023 Sep;131(9):2267-97.

* Pochelu P, Erard C, Cordier P, Petiton SG, Conche B. Weakly Supervised Faster-RCNN+ FPN to classify small animals in camera trap images. Authorea Preprints. 2023 Oct 30. (This <i>may</i> be the same as a paper I've already summarized, double-check.)

* Sakthivanitha M, Lakshmi RB, Chitra A, Priscila SS. Detection of Animal Hunters in Forest Using Regional Convolutional Neural Network Algorithm. In 2023 International Conference on New Frontiers in Communication, Automation, Management and Security (ICCAMS) 2023 Oct 27 (Vol. 1, pp. 1-8). IEEE.

* Kays R, Lasky M, Allen ML, Dowler RC, Hawkins MT, Hope AG, Kohli BA, Mathis VL, McLean B, Olson LE, Thompson CW. Which mammals can be identified from camera traps and crowdsourced photographs?. Journal of Mammalogy. 2022 Apr 7.

* Tan M, Chao W, Cheng JK, Zhou M, Ma Y, Jiang X, Ge J, Yu L, Feng L. Animal detection and classification from camera trap images using different mainstream object detection architectures. Animals. 2022 Aug 4;12(15):1976.

* Schindler F, Steinhage V. Instance segmentation and tracking of animals in wildlife videos: SWIFT-segmentation with filtering of tracklets. Ecological Informatics. 2022 Nov 1;71:101794.

* Giraldo-Zuluaga JH, Salazar A, Gomez A, Diaz-Pulido A. Recognition of mammal genera on camera-trap images using multi-layer robust principal component analysis and mixture neural networks. In 2017 IEEE 29th International Conference on Tools with Artificial Intelligence (ICTAI) 2017 Nov 6 (pp. 53-60). IEEE.

#### Papers I don't have access to but would read if I did

##### Ecology papers

* Stift AM, Shipley LA, Thornton DH. Evaluating survey methods to determine presence and species identification of jackrabbits in Washington. Journal of Mammalogy. 2026 May 28:gyag046.

* McDaniel KG. Mountain Lion (Puma concolor) Presence and Genetics in the Context of the Texas-Mexico Border Barrier System. Master's thesis, Texas A&M University-Kingsville. 2026.

* Stift AM, Shipley LA, Thornton DH. Evaluating survey methods to determine presence and species identification of jackrabbits in Washington. Journal of Mammalogy.  2026 May.

* Bassing SB, Ausband DE, Mumma MA, Thompson S, Hurley MA, Falcy MR. Mammalian predator co-occurrence affected by prey and habitat more than competitor presence at multiple time scales. Ecological Monographs. 2025 Feb;95(1):e1648

* Maierdiyali A, Wang Y, Chen J, Li R, Yang Y, Tao S, Kong Y, Lu Z. The interspecies relationships among the wildlife crossing structures of the Qinghai-Tibet Railway. Journal for Nature Conservation. 2025 May 4:126957.*

##### Technical methods papers

* Cohen A, Schliep EM, Kays R, Alyetama M, Snider M. Improving ecological inference and uncertainty quantification from camera trap data through the fusion of AI confidences and manual annotations. arXiv preprint arXiv:2605.13660. 2026 May 13.

* Santoro S, Gutiérrez‐Zapata S, Bautista C, Beery S, Calzada J, Dussert G, Fernández‐Berni J, Frauendorf M, Henrich M, Iannarilli F, Liefting Y. More Tools Than Users: A Scoping Review of Image‐Processing Automation in Mammal Camera Trapping. Mammal Review. 2026 Dec;56(4):e70052.

* Muhammad S, Xiang W, Mann S, Han K, Nair S. TemporalSwin-FPN Net: A Novel Pipeline for Metadata-Driven Sequence Classification in Camera Trap Imagery. 2024 International Conference on Digital Image Computing: Techniques and Applications (DICTA) 2024 Nov 27 (pp. 616-623). IEEE.

* Gruner P, Beukes M, Suessle V, Biber M, Jansen M, Hergenröther E, Weinmann A. Fine-Grained Visual Classification of Antelope Species. Iberian Conference on Pattern Recognition and Image Analysis 2025 Jul 1 (pp. 325-339). Cham: Springer Nature Switzerland.

* Sharpe C. Innovations in camera trapping: Streamlining image classification and adapting camera traps for small mammal monitoring.  Doctoral dissertation, Durham University. 2025.

* Ruto V, Njathi Y, Ligawa T, wa Maina C. Camera Trap Data Analysis for Grevy's Zebra Monitoring. In2025 IST-Africa Conference (IST-Africa) 2025 May 28 (pp. 1-8). IEEE.

* Muhammad S, Xiang W, Mann S, Han K, Nair S, Nair J. MoVE: multi-expert vision encoder fusion for zero-shot species classification in camera trap images. InEighth International Conference on Machine Vision and Applications (ICMVA 2025) 2025 Aug 1 (Vol. 13734, pp. 75-84). SPIE.

* Chen H, Reibman AR. Minimizing Human Labor for In-the-Wild Camera Trap Processing Pipeline. In 2024 IEEE 26th International Workshop on Multimedia Signal Processing (MMSP) 2024 Oct 2 (pp. 1-6). IEEE.

* Singh GK, Saini S, Kaur N, Shukla S. Artificial Intelligence in Wildlife Forensics. In Artificial Intelligence in Forensic Science 2024 (pp. 112-129). CRC Press.

* de la Rosa D, Álvarez A, Pérez R, Garrote G, Rivera AJ, del Jesus MJ, Charte F. NOSpcimen: A First Approach to Unsupervised Discarding of Empty Photo Trap Images. In International Work-Conference on Artificial Neural Networks 2023 Jun 19 (pp. 39-51). Cham: Springer Nature Switzerland.

* Meng DY, Li T, Li HX, Tan K, Huang ZP, Li N, Wu RH, Li XW, Chen BH, Ren GP, Xiao W. A method for automatic identification and separation of wildlife images using ensemble learning. Ecological Informatics. 2023 Aug 12:102262.

* Binta Islam S, Valles D, Hibbitts TJ, Ryberg WA, Walkup DK, Forstner MR. Animal Species Recognition with Deep Convolutional Neural Networks from Ecological Camera Trap Images. Animals. 2023 Jan;13(9):1526.

* Curran B, Nekooei SM, Chen G. Accurate New Zealand wildlife image classification-deep learning approach. In Australasian Joint Conference on Artificial Intelligence 2022 Feb 2 (pp. 632-644). Cham: Springer International Publishing.

* Schneider S, Taylor GW, Kremer SC. Similarity learning networks for animal individual re-identification: an ecological perspective. Mammalian Biology. 2022 Apr 27:1-6.

* Barr B, Underwood H, Mountrakis G, Quackenbush L. Automated Mammal Localization and Identification in Camera Trap Images for the Northeastern United States.  Authorea preprints, 04 Jul 2022.

* Radig B, Bodesheim P, Korsch D, Denzler J, Haucke T, Klasen M, Steinhage V. Automated Visual Large Scale Monitoring of Faunal Biodiversity. Pattern Recognition and Image Analysis. 2021 Jul;31(3):477-88.

<!--

### Papers that are more or less pre-publication / alternative versions of another paper that is already included

...or were otherwise redundant or out of scope in a way that made summarization unnecessary.  This section is basically here to remind me that I've already come across something.

* Wittekind M, Dierkes PW, Schneider S. Deep Learning-Based Monitoring of European Hamster Activity. Ecology and Evolution. 2026 Sep;16(9):e74267.  Note to self: trained a YOLOv8n model on O(3k) boxes.

* Marpegan L, Haedo KC, Pozzi C. Improving manual tagging of camera trap videos for wildlife studies: a visual assistance tool applied to the endangered huillin Lontra provocax. Wildlife Biology. 2026 Mar:e01539.  Note to self: this one was on the line, it's a video labeling interface that shows frame-to-frame differencing, but doesn't use AI, so I left it out.

* Raza A, Hanif F, Mohammed HA. Analyzing the enhancement of CNN-YOLO and transformer based architectures for real-time animal detection in complex ecological environments. Scientific Reports. 2025 Nov 7;15(1):1-33.

* Yoshida S, Matsuda Y, Tsubouchi K, Suwa H, Yasumoto K. Wildlife Detection using Motion History Information Captured by Camera Trap in the Dark. In Companion Proceedings of the 27th International Conference on Distributed Computing and Networking 2026 Jan 6 (pp. 22-23).

* Kissling WD, Evans JC, Zilber R, Breeze TD, Shinneman S, Schneider LC, Chalmers C, Fergus P, Wich S, Geelen LH. Development of a cost-efficient automated wildlife camera network in a European Natura 2000 site. Basic and Applied Ecology. 2024 Sep 1;79:141-52.

* Chan AH, Putra P, Schupp H, Köchling J, Straßheim J, Renner B, Schroeder J, Pearse WD, Nakagawa S, Burke T, Griesser M. YOLO-Behaviour: A simple, flexible framework to automatically quantify animal behaviours from videos. Methods in Ecology and Evolution. 2025 Apr;16(4):760-74.

* Cai Y, Tian K, Ji L, Xiao Y, Pang D, Hou P, Ji Y, Wang L, Li X, Lu J, Zhang W. A novel target-oriented enhanced infrared camera trap data screening method. Scientific Reports. 2025 May 10;15(1):1-4.

* Barnas AF, Fisher JT. Will using artificial intelligence to review camera trap images reduce human connection to wildlife research? Wildlife Society Bulletin. 2025 Jun;49(2):e1588.

* Shameer M, Mubeena V. Comparative Analysis Of Various Opencv Methods For Automatic Species Detection Using Camera Trap Images. International Journal of Environmental Sciences. 2025 Jun 10;11(9s):1121-7.

* Leonor AM. A Deep-learning Based System for Assisting in the Annotation of Time-lapse Photography Datasets in Animal Ecology, 2025.

* Amin N, Oyshi NT, Zidan TA, Noor M, Shafin MA. Automated species identification in camera trap images for wildlife conservation. Doctoral dissertation, Brac University, 2025.

* Allabadi G, Lucic A, Wang YX, Adve V. Learning to detect novel species with SAM in the wild. International Journal of Computer Vision. 2025 May;133(5):2247-58.

* Zhang Q, Ahmed K, Khan MI, Wang H, Qu Y.  YOLO-FCE: A Feature and Clustering Enhanced Object Detection Model for Species Classification. Pattern Recognition, 2025 July.

* Velez Gomez J. Enhancing mammal conservation in multi-functional landscapes using artificial intelligence, joint species distribution modeling and ecological experimentation.  PhD thesis, 2022.

* Arends AJ. Monitoring endangered wildlife utilising computer vision models (Bachelor's thesis, University of Twente).

* Ma Y, Tan M, Liu X, Zhang Y, Xu Z, Sun W, Ge J, Feng L. Deep learning for Amur tiger re-identification in camera traps: A tool assisting population monitoring and spatio-temporal analysis. Ecological Indicators. 2025 Feb 1;171:113227.

* Dede J, Förster A. Thewolf – Automatic Labelling, Evaluation and Model Training Optimised for Camera Trap Wildlife Images.

* Antonov A. Development and Evaluation of an AI-Driven Pipeline for Wildlife Monitoring (Bachelor's thesis, University of Twente).

* He H, Xie H, Shen G, Fu B, You H, Sanchez Silva V. 4S-Classifier: empowering conservation through semi-supervised learning for rare and endangered species.  2025.

* Yang Z, Tian Y, Wang L, Zhang J. Enhancing generalization in camera trap image recognition: Fine-tuning visual language models. Neurocomputing. 2025 Jun 14;634:129826.

* Murali K, Prashanthi R, Bai JN, Reddy MC. Automated Detection of Large Animals in Road Scene Environments Using Deep Learning. International Journal of Human Computations & Intelligence. 2025 May 16;4(4):500-10.

* Darras KF, Balle M, Xu W, Yan Y, Zakka VG, Toledo-Hernández M, Sheng D, Lin W, Zhang B, Lan Z, Fupeng L. Eyes on nature: Embedded vision cameras for multidisciplinary biodiversity monitoring. BioRxiv. 2023 Jul 29:2023-07.

* Hijii J, Naguwa W, Chhimcanal B. Creating a Framework to Test the Effectiveness of a Suite of Projects in the Maunalua Region.  University of Hawaii student project.

* Lamb G, Lo CH, Wu J, Lee CK. An active learning model to classify animal species in Hong Kong. arXiv preprint arXiv:2403.15675. 2024 Mar 23.

* Zhong Y, Li X, Xie J, Zhang J. A Lightweight Automatic Wildlife Recognition Model Design Method Mitigating Shortcut Learning. Animals. 2023 Feb 25;13(5):838.

* de la Rosa D, Álvarez A, Pérez R, Garrote G, Rivera AJ, del Jesus MJ, Charte F. NOSpcimen: A First Approach to Unsupervised Discarding of Empty Photo Trap Images. In International Work-Conference on Artificial Neural Networks 2023 Jun 19 (pp. 39-51). Cham: Springer Nature Switzerland.

* Gurule M. The Impacts of Transfer Learning for Ungulate Recognition at Sevilleta National Wildlife Refuge. 2023.

* Singh K, Singhal M, Singh N, Rawat SS, Gupta V. A review on wildlife identification and classification. Artificial Intelligence, Blockchain, Computing and Security Volume 1. 2023:21-5.

* Barta Z. Deep learning in terrestrial conservation biology. Biologia Futura. 2024 Jan 16:1-9.

* Thangaraj, R., Rajendar, S., Sanjith, M., Sasikumar, S. and Chandhru, L., 2023, January. Automated Recognition of Wild Animal Species in Camera Trap Images Using Deep Learning Models. In 2023 Third International Conference on Advances in Electrical, Computing, Communication and Sustainable Technologies (ICAECT) (pp. 1-5). IEEE.

* Miao Z, Gaynor KM, Wang J, Liu Z, Muellerklein O, Norouzzadeh MS, McInturff A, Bowie RC, Nathan R, Yu SX, Getz WM. A comparison of visual features used by humans and machines to classify wildlife. BioRxiv. 2018 Oct 22:450189.

* Chiang VS, Park JH. Using DeepLabCut to study sexual behaviour in the lab and the wild. Science Open Posters. 2022 Dec 13.

* Battu T, Lakshmi DS. Animal image identification and classification using deep neural networks techniques. Measurement: Sensors. 2023 Feb 1;25:100611.

* Neupane SB, Sato K, Gautam BP. A literature review of computer vision techniques in wildlife monitoring.

* Jia L, Tian Y, Zhang J. Identifying Animals in Camera Trap Images via Neural Architecture Search. Computational intelligence and neuroscience. 2022 Feb 7;2022.

* Shepley A, Falzon G, Lawson C, Meek P, Kwan P. U-Infuse: Democratization of Customizable AI for Object Detection. bioRxiv. 2020 Jan 1.

* Islam SB, Valles D. Identification of Wild Species in Texas from Camera-trap Images using Deep Neural Network for Conservation Monitoring. 10th Annual Computing and Communication Workshop and Conference (CCWC) 2020 Jan 6 (pp. 0537-0542). IEEE.

*  Zualkernan IA, Dhou S, Judas J, Sajun AR, Gomez BR, Hussain LA, Sakhnini D. Towards an iot-based deep learning architecture for camera trap image classification. In 2020 IEEE Global Conference on Artificial Intelligence and Internet of Things (GCAIoT) 2020 Dec 12 (pp. 1-6). IEEE.

* Yousif H, Kays R, Zhihai H. Dynamic Programming Selection of Object Proposals for Sequence-Level Animal Species Classification in the Wild. IEEE Transactions on Circuits and Systems for Video Technology, 2019.

*  Yousif H, Yuan J, Kays R, He Z. (2017, May). Fast human-animal detection from highly cluttered camera-trap images using joint background modeling and deep learning classification. In 2017 IEEE international symposium on circuits and systems (ISCAS) (pp. 1-4). IEEE.

* Miguel A, Beard JS, Bales-Heisterkamp C, Bayrakcismith R. (2017, November). Sorting camera trap images. In 2017 IEEE Global Conference on Signal and Information Processing (GlobalSIP) (pp. 249-253). IEEE.

* Miguel A, Beery S, Flores E, Klemesrud L, Bayrakcismith R (2016, September). Finding areas of motion in camera trap images. In 2016 IEEE international conference on image processing (ICIP) (pp. 1334-1338). IEEE.

* Zheng X, Owen MA, Nie Y, Hu Y, Swaisgood RR, Yan L, Wei F. Individual identification of wild giant pandas from camera trap photos–a systematic and hierarchical approach. Journal of Zoology. 2016 Dec;300(4):247-56.

* Gomez A, Diez G, Salazar A, Diaz A. (2016, December). Animal identification in low quality camera-trap images using very deep convolutional neural networks and confidence thresholds. In International Symposium on Visual Computing (pp. 747-756). Springer, Cham.

* Anantha Babu S, Manikandan V, Jaiganesh M, John Basha M, Divya P. Detecting Wildlife Trapped Images Using Automatically Shared Nearest Neighbouring Pixels (ASNNP). In Inventive Computation and Information Technologies: Proceedings of ICICIT 2022 2023 Mar 2 (pp. 1-14). Singapore: Springer Nature Singapore.

-->

#### LILA-only (non-camera-trap) papers

## Data sources for camera trap ML

### LILA

> <http://lila.science>

LILA BC (Labeled Information Library of Alexandria: Biology and Conservation) is the only large repository of openly available camera trap images that I'm aware of. It currently contains several tens of millions of images spread over ~30 data sets, a bit more than half of which are <a href="https://lila.science/category/camera-traps/">camera trap data</a>.  (Full disclosure: I maintain LILA, so my claim that it's the only repository of its kind is likely quite biased. YMMV.) 

### Wild Album

> <https://album.wildlabs.net>

<a href="https://album.wildlabs.net/">Wild Album</a> is a portal that surfaces CamtrapDP datasets that are available on <a href="https://gbif.org">GBIF</a>.

### Wildlife Insights

> <https://wildlifeinsights.org>

Noting Wildlife Insights here too in anticipation of future data release; as embargo periods expire and the infrastructure becomes available to download images, Wildlife Insights will easily eclipse LILA wrt total number of publicly available labeled images.

### Camera-trap-related competitions (with training data)

* [Conser-vision Practice Area](https://www.drivendata.org/competitions/87/competition-image-classification-wildlife-conservation/) (camera trap image classification)
* [Deep Chimpact](https://www.drivendata.org/competitions/82/competition-wildlife-video-depth-estimation/) (depth estimation for wildlife conservation)
* [Hakuna Ma-data](https://www.drivendata.org/competitions/59/camera-trap-serengeti/) (camera trap image classification)
* [Pri-matrix Factorization](https://www.drivendata.org/competitions/49/deep-learning-camera-trap-animals/) (individual chimp recognition)
* [iWildCam](https://github.com/visipedia/iwildcam_comp) (camera trap image classification)

### All the other camera trap datasets I know about

The [terrestrial wild animals](https://lila.science/otherdatasets#images-terrestrial-animals-ground) section of LILA's "other data sets" list (i.e., data sets that aren't "on" LILA, just listed there) isn't exclusively camera trap datasets, but it includes a handful of camera trap datasets.

## Metadata standards for camera trap data

### Camtrap DP

> <https://camtrap-dp.tdwg.org>

> <https://github.com/tdwg/camtrap-dp>

Bubnicki JW, Norton B, Baskauf SJ, Bruce T, Cagnacci F, Casaer J, Churski M, Cromsigt JP, Dal Farra S, Fiderer C, Forrester TD. Camtrap DP: An open standard for the FAIR exchange and archiving of camera trap data.  EcoEvoRxiv, 2023.

As of 10/2023, export to Camtrap DP is supported by Agouti and Trapper; import from Camtrap DP is supported by GBIF.  If you are looking for a standard to consume or publish, my relatively unbiased opinion is that Camtrap DP is the one to which you want to hitch your wagon.

### Camera Trap Metadata Standard (CTMS)

Forrester T, O'Brien T, Fegraus E, Jansen PA, Palmer J, Kays R, Ahumada J, Stern B, McShea W. An open standard for camera trap data. Biodiversity Data Journal. 2016(4).

Mentioning this here mostly to highlight that it's superseded by Camtrap DP.

### COCO Camera Traps

[COCO Camera Traps](https://github.com/agentmorris/MegaDetector/blob/main/megadetector/data_management/README.md#coco-camera-traps-format) is a minor extension to the [COCO format](https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-coco-overview.html), relevant only because it's used for all the camera trap data on [LILA](https://lila.science).  Suitable for representing ML training data, but incomplete for ecology applications.


## Further reading

* [Awesome Deep Ecology](https://github.com/patrickcgray/awesome-deep-ecology) (review of deep learning applications in ecology)
* [Computer Vision and Aerial Imagery for Wildlife Conservation](https://bkellenb.github.io/cv-for-wildlife-aerial-imagery/) (page similar to this one, focused on aerial imagery)
* [Datasets with annotated wildlife in drone/aerial images](https://github.com/agentmorris/agentmorrispublic/blob/main/drone-datasets.md) (tracks datasets and models related to drone/aerial wildlife surveys)


## Places to chat about this stuff

* ["Camera Traps" group at WILDLABS](https://wildlabs.net/groups/camera-traps)
* ["Camera Traps" channel in the "AI for Conservation" Slack workspace](https://aiforconservation.slack.com/archives/CM7GR4DB6)
