// SPDX-License-Identifier: GPL-3.0
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@#▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇##########################▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@@#▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇#######%********************%#####@#▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▁@###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####%%******%#################%******%####@▇▇▇▇▇▇▇▇▇▇▇@####▓▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▓######▇▇▇▇▇▇▇▇▇█#####*****##############################*****%####▇▇▇▇▇▇@######▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@##%####@▇▇▇▇#####****######################################****#####▇#####%##@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@##**%###▇@###%***############################################***%######**##@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###***#####***%########################*#######################%*%###***###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###%****%#############################%**##########################%****##@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###%*****%#######################%##*%**%##%#####################*****###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####*******%###############%%****##%%%***%##****%##############******%#####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇█######********##%######%*********##%%%%****%#%********%#####%##*******###%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###*###%*******%#%***###%********##*%%%%*****%#%*******###%**##*******###***###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###**%###%*******##*****###******##%*%%%%%*****%#%****%##****%#%*******####***####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###**%#####%*******##%**###******##%*%%%%%*******##%*****##%**##*******######%**####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####**%########*******##%##%******##%*%%%######%****##%*****#####******%########%**###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###**%###########%*****###******%##%*##############%*###*****%##*****%###########%**###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###***#####@#########****%##%****########################%***###****%##############***@##▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###**######**%%##%*%###%***###****%##%%%###########%*%##****##%**%###%**###%**%#####**%##@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###**%########%***%#%**%###%*%##%***%###%***%###%***%###***%##*%###%***%%****%#######%**###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###%**%###########%*********%######****####%********###%***######%*********%###########**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###%**###############%*********%####%***#####*****####%**%####%*********%##############%**###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇##@**%##########**%######%********%###***%#####*#####***%##%********%#####%**###########**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###**%#########*****#########%************%#########***%*********%########****##########**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###**#########%****#########%###%***********#######**********%###%########%***%#########**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####**#########*****@##%#####****%###%********####%*******%###%****%########****%########***###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####**########******###*#####%*******####%*****%#******%####*******%###%%##%*****########***###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####**%######%*******##*%######****%#########%*****%#########%***%#####*###*******#######**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇##@***######********###**######################%####################%**##%*******#######**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇###%**#######********%##**%##############%%%%%###%**%#############%***##********#######%**%###▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@##%**%#######*********###%********%####%%%%%%%******%####%%*******%##%*******%########%**####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###***@########%*********%%######%%**###%%%%%%*****%###%*%%######%*********%##########***###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###**%#####*####%*****************###%##%%%%%*****######%***************%####*%#####%**####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###***####%**%######%**********%##%***###%%%%****###%***###*********%######%***#####***###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▓####***####****##########@######*******###%%%***%###******%#####@#########%***%####***@###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇####***####****%###%##########%********###%%%*%###********#########%%###****%###@***%###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###%***######%**##%%%%%########%*******##%%**###******%########%%%%##%*%#@#####***%###@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@###%***############%%%%%%#######%*****%##%%###*****%######%%%%%%########%####***%####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇#####***####******%#####%%%%%######****%#####****%#####%%%%%#####%******####***%####@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####***%###%******%####%%%%%%%#####%**%###%**######%%%%%#####*******####%***#####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####%***####%*******####%%%%%##%%####%##%%###%*##%%%%%####*******%####***%#####▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####****####%*******####%%%%##%%%%######%***%##%%%###%*******%####****#####@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####%****#####******#%####%##%%%%%%%%******##%%#####%*****#####****%####@@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@####%****######***##**######%%%%%%******%#####%*%#***%#####****%#####@#▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇######*****########****######%%%%*****#####%***##%#####%****%######@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇#######%*****######*****######%%***%####%****######%****%#######@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@#####@%*****%####%****#####%*%#####****%###%******########@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇#@#######%****####%****#########****####*****%#########▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇##########%*######***%#####***%#####%%#@########@█▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@##############@%**%#***%################@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇@@@############***#############@#@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇#@@###############@▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇
// ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇  
/**
 *     NOTICE
 *
 *     BERT V4 is the Sponsored Requests Layer of the BERT protocol, designed
 *     to connect sponsor-defined briefs with competing executor proposals
 *     and transparent, milestone-based payments.
 *
 *     Each request defines its requirements, budget, deadlines and decision
 *     policy before funding. Selection and delivery review can be performed
 *     by the organizer, a fixed jury, or an eligible Community electorate
 *     based on a historical membership snapshot.
 *
 *     Funds are held in isolated, prefunded escrows. Accepted milestones
 *     create irrevocable executor and commission credits, while unapproved
 *     funds follow the agreed termination and refund rules. Earned protocol
 *     commissions are collected separately from executor payments.
 *
 *     BERT V4 extends the protocol as a separate layer without granting
 *     access to existing V2 or V3 reserves. It records decisions and enforces
 *     settlement rules, but does not objectively judge work quality or
 *     provide built-in arbitration.
 *
 *     Copyright (C) 2026, BERT contributors.
 *
 *     This program is free software: you can redistribute it and/or modify
 *     it under the terms of the GNU General Public License as published by
 *     the Free Software Foundation, either version 3 of the License, or
 *     (at your option) any later version.
 *
 *     This program is distributed in the hope that it will be useful,
 *     but WITHOUT ANY WARRANTY; without even the implied warranty of
 *     MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 *     GNU General Public License for more details.
 *
 *     You should have received a copy of the GNU General Public License
 *     along with this program. If not, see <https://www.gnu.org/licenses/>.
 */
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Math} from "@openzeppelin/contracts/utils/math/Math.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {ISponsoredMilestoneEscrow} from "../interfaces/ISponsoredMilestoneEscrow.sol";
import {V4Types} from "../libraries/V4Types.sol";
import {EscrowStatus, MilestoneDecision, TerminationReason} from "../utils/EscrowEnums.sol";
import {
    InvalidTerms, InvalidState, Unauthorized, DeadlinePassed, DeadlineNotReached,
    StaleReview, InvalidEvidence, NothingToWithdraw, PreviousPaymentUnclaimed,
    UnsupportedTransfer, CustodyShortfall
} from "../utils/V4Errors.sol";

/**
 * @title SponsoredMilestoneEscrow
 * @notice Local V4 delivery kernel for a single already selected contractor.
 * @dev Not a complete request/selection protocol. The immutable decision authority
 * must be the organizer or a separately reviewed Jury/Community policy.
 * There is no owner, upgrade, arbitrary withdrawal, pause or arbitration.
 * Only exact-transfer, non-rebasing ERC20 assets are supported.
 * @custom:version 1.0.0
 */
contract SponsoredMilestoneEscrow is ISponsoredMilestoneEscrow, ReentrancyGuard {
    using SafeERC20 for IERC20;

    /* ========== CONSTANTS ========== */

    /// @notice Basis-point denominator; 10000 represents the entire gross amount.
    uint256 public constant BPS = 10_000;
    /// @notice Maximum fixed delivery stages per application/order: eight.
    uint256 public constant MAX_MILESTONES = 8;
    /// @notice Maximum permitted duration of any bounded order window: 90 days.
    uint256 public constant MAX_WINDOW = 90 days;

    /* ========== FIXED ORDER CONFIGURATION ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    IERC20 public immutable override usdc;
    /// @inheritdoc ISponsoredMilestoneEscrow
    address public immutable override sponsor;
    /// @inheritdoc ISponsoredMilestoneEscrow
    address public immutable override executor;
    /// @inheritdoc ISponsoredMilestoneEscrow
    address public immutable override decisionAuthority;
    /// @inheritdoc ISponsoredMilestoneEscrow
    address public immutable override feeReceiver;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override feeBps;
    /// @inheritdoc ISponsoredMilestoneEscrow
    bytes32 public immutable override agreementHash;
    /// @inheritdoc ISponsoredMilestoneEscrow
    bytes32 public immutable override configurationHash;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override acceptBy;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override reviewWindow;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override reviewGraceWindow;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override correctionWindow;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override nextMilestoneStartWindow;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public immutable override budget;

    /* ========== DELIVERY STATE AND LIABILITIES ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    EscrowStatus public override status;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override currentMilestone;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override deliveryDeadline;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override reviewDueAt;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override reviewDeadline;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override nextMilestoneStartDeadline;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override reviewId;
    /// @inheritdoc ISponsoredMilestoneEscrow
    bytes32 public override proofHash;
    /// @inheritdoc ISponsoredMilestoneEscrow
    bool public override correctionUsed;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override remainingBudget;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override approvedGross;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override earnedFee;
    /// @inheritdoc ISponsoredMilestoneEscrow
    uint256 public override totalCredits;
    /// @inheritdoc ISponsoredMilestoneEscrow
    mapping(address => uint256) public override credits;
    /// @dev Ordered fixed requirements, gross amounts and delivery windows accepted by the executor.
    V4Types.Milestone[] private _milestones;

    /* ========== CONSTRUCTOR ========== */

    /**
     * @notice Pins complete delivery terms and schedule without funding or paying an advance.
     * @param token Exact-transfer settlement token, not a native gas balance.
     * @param terms Complete fixed order/request terms; validation applies before any funding.
     * @param milestones Ordered fixed stage requirements, gross amounts and delivery windows; one to eight entries.
     */
    constructor(
        IERC20 token,
        V4Types.EscrowTerms memory terms,
        V4Types.Milestone[] memory milestones
    ) {
        if (address(token).code.length == 0) {
            revert InvalidTerms();
        }

        if (
            terms.sponsor == address(0) ||
            terms.executor == address(0) ||
            terms.decisionAuthority == address(0) ||
            terms.feeReceiver == address(0)
        ) {
            revert InvalidTerms();
        }

        if (
            terms.sponsor == terms.executor ||
            terms.decisionAuthority == terms.executor ||
            terms.feeReceiver == terms.executor
        ) {
            revert InvalidTerms();
        }

        if (
            terms.sponsor == address(this) ||
            terms.executor == address(this) ||
            terms.decisionAuthority == address(this) ||
            terms.feeReceiver == address(this)
        ) {
            revert InvalidTerms();
        }

        if (terms.agreementHash == bytes32(0) || terms.feeBps > BPS) {
            revert InvalidTerms();
        }

        if (
            terms.acceptBy <= block.timestamp ||
            terms.acceptBy - block.timestamp > MAX_WINDOW
        ) {
            revert InvalidTerms();
        }

        if (
            !_validWindow(terms.reviewWindow) ||
            !_validWindow(terms.reviewGraceWindow) ||
            !_validWindow(terms.correctionWindow) ||
            !_validWindow(terms.nextMilestoneStartWindow)
        ) {
            revert InvalidTerms();
        }

        if (milestones.length == 0 || milestones.length > MAX_MILESTONES) {
            revert InvalidTerms();
        }

        uint256 total = 0;

        for (uint256 i; i < milestones.length; ++i) {
            V4Types.Milestone memory milestone = milestones[i];
            if (
                milestone.requirementsHash == bytes32(0) ||
                milestone.grossAmount == 0 ||
                !_validWindow(milestone.deliveryWindow)
            ) {
                revert InvalidTerms();
            }
            total += milestone.grossAmount;
            _milestones.push(milestone);
        }

        usdc = token;
        sponsor = terms.sponsor;
        executor = terms.executor;
        decisionAuthority = terms.decisionAuthority;
        feeReceiver = terms.feeReceiver;
        feeBps = terms.feeBps;
        agreementHash = terms.agreementHash;
        configurationHash = keccak256(abi.encode(block.chainid, address(this), address(token), terms, milestones));
        acceptBy = terms.acceptBy;
        reviewWindow = terms.reviewWindow;
        reviewGraceWindow = terms.reviewGraceWindow;
        correctionWindow = terms.correctionWindow;
        nextMilestoneStartWindow = terms.nextMilestoneStartWindow;
        budget = total;
    }

    /* ========== FUNDING AND ACCEPTANCE ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    function fund() external nonReentrant {
        if (msg.sender != sponsor) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.AwaitingFunding) {
            revert InvalidState();
        }
        if (block.timestamp >= acceptBy) {
            revert DeadlinePassed();
        }

        status = EscrowStatus.AwaitingAcceptance;
        remainingBudget = budget;

        uint256 beforeEscrow = usdc.balanceOf(address(this));
        uint256 beforeSponsor = usdc.balanceOf(sponsor);
        usdc.safeTransferFrom(msg.sender, address(this), budget);
        if (
            usdc.balanceOf(address(this)) != beforeEscrow + budget ||
            usdc.balanceOf(sponsor) + budget != beforeSponsor
        ) {
            revert UnsupportedTransfer();
        }

        emit Funded(sponsor, budget);
    }

    /// @inheritdoc ISponsoredMilestoneEscrow
    function accept(bytes32 expectedConfigurationHash) external nonReentrant {
        if (msg.sender != executor) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.AwaitingAcceptance) {
            revert InvalidState();
        }
        if (block.timestamp >= acceptBy) {
            revert DeadlinePassed();
        }
        if (expectedConfigurationHash != configurationHash) {
            revert InvalidTerms();
        }

        emit OrderAccepted(executor, agreementHash);

        _startMilestone();
    }

    /// @inheritdoc ISponsoredMilestoneEscrow
    function decline() external nonReentrant {
        if (msg.sender != executor) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.AwaitingAcceptance) {
            revert InvalidState();
        }
        _terminate(TerminationReason.Declined);
    }

    /* ========== MILESTONE BUSINESS LOGIC ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    function startNextMilestone() external nonReentrant {
        if (msg.sender != executor) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.AwaitingNextMilestone) {
            revert InvalidState();
        }
        if (block.timestamp >= nextMilestoneStartDeadline) {
            revert DeadlinePassed();
        }
        if (credits[executor] != 0) {
            revert PreviousPaymentUnclaimed();
        }
        _startMilestone();
    }

    /// @inheritdoc ISponsoredMilestoneEscrow
    function submitProof(bytes32 evidenceHash) external nonReentrant {
        if (msg.sender != executor) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.AwaitingProof) {
            revert InvalidState();
        }
        if (block.timestamp >= deliveryDeadline) {
            revert DeadlinePassed();
        }
        if (evidenceHash == bytes32(0)) {
            revert InvalidEvidence();
        }

        proofHash = evidenceHash;
        reviewId++;
        reviewDueAt = block.timestamp + reviewWindow;

        // Grace is fixed at submission; late finalization cannot restart its clock.
        reviewDeadline = reviewDueAt + reviewGraceWindow;
        status = EscrowStatus.InReview;

        emit ProofSubmitted(currentMilestone, reviewId, evidenceHash, reviewDueAt, reviewDeadline);
    }

    /**
     * @inheritdoc ISponsoredMilestoneEscrow
     * @dev Approval vests backed pull-credits, not an external token transfer. It is
     *       final: there is no appeal or sponsor veto, including after a later expiry.
     */
    function decide(
        uint256 milestone,
        uint256 expectedReviewId,
        MilestoneDecision decision,
        bytes32 reasonHash
    ) external nonReentrant {
        if (msg.sender != decisionAuthority) {
            revert Unauthorized();
        }
        if (status != EscrowStatus.InReview) {
            revert InvalidState();
        }
        if (milestone != currentMilestone || expectedReviewId != reviewId) {
            revert StaleReview();
        }
        if (block.timestamp >= reviewDeadline) {
            revert DeadlinePassed();
        }
        if (reasonHash == bytes32(0)) {
            revert InvalidEvidence();
        }

        emit ReviewDecided(milestone, expectedReviewId, msg.sender, decision, reasonHash);

        if (decision == MilestoneDecision.Approve) {
            _approve();
        } else {
            bool terminal = correctionUsed;
            emit ProofRejected(milestone, expectedReviewId, reasonHash, terminal);

            if (terminal) {
                _terminate(TerminationReason.Rejected);
            } else {
                correctionUsed = true;
                deliveryDeadline = block.timestamp + correctionWindow;
                status = EscrowStatus.AwaitingProof;
                emit CorrectionOpened(milestone, deliveryDeadline);
            }
        }
    }

    /* ========== EXPIRY AND WITHDRAWALS ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    function expire() external nonReentrant {
        TerminationReason reason = TerminationReason.AcceptanceExpired;
        uint256 deadline = acceptBy;
        if (status == EscrowStatus.AwaitingFunding || status == EscrowStatus.AwaitingAcceptance) {
            deadline = acceptBy;
            reason = TerminationReason.AcceptanceExpired;
        } else if (status == EscrowStatus.AwaitingProof) {
            deadline = deliveryDeadline;
            reason = TerminationReason.DeliveryExpired;
        } else if (status == EscrowStatus.InReview) {
            deadline = reviewDeadline;
            reason = TerminationReason.ReviewExpired;
        } else if (status == EscrowStatus.AwaitingNextMilestone) {
            deadline = nextMilestoneStartDeadline;
            reason = TerminationReason.StartExpired;
        } else {
            revert InvalidState();
        }

        if (block.timestamp < deadline) {
            revert DeadlineNotReached();
        }

        _terminate(reason);
    }

    /// @inheritdoc ISponsoredMilestoneEscrow
    function withdraw(address payee) external nonReentrant {
        uint256 amount = credits[payee];
        if (amount == 0) {
            revert NothingToWithdraw();
        }
        uint256 beforeEscrow = usdc.balanceOf(address(this));
        if (beforeEscrow < remainingBudget + totalCredits) {
            revert CustodyShortfall();
        }
        uint256 beforePayee = usdc.balanceOf(payee);

        credits[payee] = 0;
        totalCredits -= amount;

        usdc.safeTransfer(payee, amount);
        if (
            usdc.balanceOf(address(this)) != beforeEscrow - amount ||
            usdc.balanceOf(payee) != beforePayee + amount
        ) {
            revert UnsupportedTransfer();
        }

        emit CreditWithdrawn(payee, amount);
    }

    /* ========== VIEWS ========== */

    /// @inheritdoc ISponsoredMilestoneEscrow
    function milestoneCount() external view returns (uint256) {
        return _milestones.length;
    }
    /// @inheritdoc ISponsoredMilestoneEscrow
    function getMilestone(uint256 index) external view returns (V4Types.Milestone memory) {
        return _milestones[index];
    }

    /// @inheritdoc ISponsoredMilestoneEscrow
    function accounting() external view returns (
        uint256 actual,
        uint256 reserved,
        uint256 claimable,
        uint256 surplus,
        uint256 shortfall
    ) {
        actual = usdc.balanceOf(address(this));
        reserved = remainingBudget;
        claimable = totalCredits;

        uint256 liabilities = reserved + claimable;
        if (actual >= liabilities) {
            surplus = actual - liabilities;
        } else {
            shortfall = liabilities - actual;
        }
    }

    /* ========== INTERNAL TRANSITIONS ========== */

    /// @dev Moves one gross stage reservation into irreversible net/fee credits using cumulative floor rounding, then advances the stage or completes.
    function _approve() private {
        uint256 gross = _milestones[currentMilestone].grossAmount;

        remainingBudget -= gross;
        approvedGross += gross;

        uint256 cumulativeFee = Math.mulDiv(approvedGross, feeBps, BPS);
        // Charge only the cumulative rounding increment. For a tiny stage it can
        // equal that stage's gross, leaving no new executor credit to withdraw.
        uint256 fee = cumulativeFee - earnedFee;
        earnedFee = cumulativeFee;

        _credit(executor, gross - fee);
        _credit(feeReceiver, fee);

        emit MilestoneApproved(currentMilestone, reviewId, gross, gross - fee, fee);

        if (currentMilestone + 1 == _milestones.length) {
            status = EscrowStatus.Completed;
            emit OrderCompleted();
        } else {
            currentMilestone++;
            correctionUsed = false;
            nextMilestoneStartDeadline = block.timestamp + nextMilestoneStartWindow;
            status = EscrowStatus.AwaitingNextMilestone;
        }
    }

    /// @dev Starts the explicit delivery clock for the active index and clears stale proof/review/start metadata.
    function _startMilestone() private {
        status = EscrowStatus.AwaitingProof;
        deliveryDeadline = block.timestamp + _milestones[currentMilestone].deliveryWindow;
        proofHash = bytes32(0);
        reviewDueAt = 0;
        reviewDeadline = 0;
        nextMilestoneStartDeadline = 0;
        emit MilestoneStarted(currentMilestone, deliveryDeadline);
    }

    /**
     * @dev Converts only unapproved remainingBudget into fixed sponsor credit; previously earned credits are not clawed back.
     * @param reason Terminal cause for refunding only the unapproved remainder.
     */
    function _terminate(TerminationReason reason) private {
        uint256 refund = remainingBudget;
        remainingBudget = 0;
        status = EscrowStatus.Terminated;
        _credit(sponsor, refund);
        emit OrderTerminated(reason, refund);
    }

    /**
     * @dev Increases one beneficiary credit and aggregate liability together, including a possible zero increment.
     * @param payee Existing fixed credit beneficiary; tokens always go to this same address.
     * @param amount Settlement-token base units, not an extra payment on top of funded budget.
     */
    function _credit(address payee, uint256 amount) private {
        credits[payee] += amount;
        totalCredits += amount;
    }

    /* ========== VALIDATION HELPERS ========== */

    /**
     * @dev Checks a positive bounded duration no longer than MAX_WINDOW.
     * @param value Duration in seconds to validate against the positive MAX_WINDOW bound.
     * @return True only for a positive duration no longer than MAX_WINDOW.
     */
    function _validWindow(uint256 value) private pure returns (bool) {
        return value != 0 && value <= MAX_WINDOW;
    }
}
