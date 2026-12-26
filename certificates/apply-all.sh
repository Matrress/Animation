#!/bin/bash
# every live model; $1 = folder with <product id>.html (the live descriptions), $2 = output folder. Partners, Ambient and Baby come from their own builds.
cd "$(dirname "$0")/.."; L=$1; O=$2; W=wording/release; go(){ python3 certificates/apply.py "$1" "$2" "$3" "$O/$1" 2>&1 | tail -1; }
go 831592302 $L/831592302.html $W/botanic-tv-r19-18853286fde05aa44aa7.js
go 775209252 $L/775209252.html $W/botanic-dual-plush-tv-r19-12555173f4de909ae0af.js
go 644897086 $L/644897086.html $W/bio-comfort-tv-194ebb4f35a919ac5e56.js
go 775209253 $L/775209253.html $W/bio-comfort-dual-plush-tv-0efc8add1d8efce39f56.js
go 644846882 $L/644846882.html $W/orthopaedic-tv-70d623b364f77fed4be8.js
go 644710849 ambient/standard/dist/ambient-description.html ambient/dist/ambient-tv-*.js
go 830495507 partners/standard/dist/partners-description.html partners/dist/partners-tv-*.js
go 876311857 baby/standard/dist/baby-description.html baby/dist/baby-tv-*.js
go 645573429 $L/645573429.html -   # the other three toppers: toppers/make.sh
