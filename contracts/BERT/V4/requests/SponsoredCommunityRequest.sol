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
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {ICommunityHub} from "../../V3/interfaces/ICommunityHub.sol";
import {ICommunityMembershipSnapshot} from "../../V3/interfaces/ICommunityMembershipSnapshot.sol";
import {ICommunitySnapshotHubDeployer} from "../../V3/interfaces/ICommunitySnapshotHubDeployer.sol";
import {CommunityTypes} from "../../V3/libraries/CommunityTypes.sol";
import {SponsoredCommunityConsent} from "../policies/SponsoredCommunityConsent.sol";
import {ISponsoredCommunityRequest} from "../interfaces/ISponsoredCommunityRequest.sol";
import {ISponsoredRequestRegistry} from "../interfaces/ISponsoredRequestRegistry.sol";
import {ISponsoredRequest} from "../interfaces/ISponsoredRequest.sol";
import {ISponsoredMilestoneEscrow} from "../interfaces/ISponsoredMilestoneEscrow.sol";
import {V4Types} from "../libraries/V4Types.sol";
import {DecisionMode, RequestStatus} from "../utils/RequestEnums.sol";
import {EscrowStatus, MilestoneDecision} from "../utils/EscrowEnums.sol";
import {
    InvalidCommunityPolicy, CommunityElectorateNotSealed, CommunityElectorateAlreadySealed,
    CommunityVoterRequired, InvalidCommunityBatch
} from "../utils/CommunityPolicyErrors.sol";
import {
    Unauthorized, InvalidState, InvalidApplication, DeadlinePassed, DeadlineNotReached,
    InvalidReview, InvalidReason, AlreadyVoted, QuorumNotReached, NothingToWithdraw,
    UnsupportedTransfer, CustodyShortfall
} from "../utils/V4Errors.sol";

/**
 * @title SponsoredCommunityRequest
 * @notice Historical Members govern one externally sponsored request and its delivery.
 * @dev The underlying Organizer-mode request has THIS ownerless contract as its
 * organizer/decision authority. No EOA can select or review on its behalf.
 * Applications go directly to that request; every applicant is excluded in
 * bounded batches before voting. Not arbitration or unique-person proof.
 */
contract SponsoredCommunityRequest is ISponsoredCommunityRequest, ReentrancyGuard {
    using SafeERC20 for IERC20;

    /* ========== FIXED GOVERNANCE AND FUNDING CONTEXT ========== */

    /// @notice Maximum number of applications processed in a single exclusion transaction: 64.
    uint256 public constant MAX_BATCH = 64;
    /// @notice Maximum additional fixed fee-beneficiary conflicts accepted from the reviewed registry.
    uint256 public constant MAX_REVIEW_CONFLICTS = 16;
    /// @notice Fixed directory that created this instance; not an arbitrary caller-selected trust root.
    address public immutable registry;
    /// @notice Fixed human budget sponsor and refund beneficiary, distinct from the underlying child organizer policy.
    address public immutable organizer;
    /// @notice Fixed Community Hub whose current status/roles are consulted; identity needs an authenticated origin.
    ICommunityHub public immutable community;
    /// @notice Fixed reviewed Hub-construction provenance root, not an arbitrary getter-compatible contract.
    ICommunitySnapshotHubDeployer public immutable origin;
    /// @notice Recorded snapshot-capable membership of the authenticated Community.
    ICommunityMembershipSnapshot public immutable membership;
    /// @notice Strictly past end-of-block electorate cutoff, fixed before intake.
    uint256 public immutable snapshotBlock;
    /// @notice Complete eligible address count at snapshot, before request-specific conflict exclusions.
    uint256 public immutable originalPopulation;
    /// @notice Exclusive wall-clock end of intake and inclusive start of selection.
    uint256 public immutable applicationDeadline;
    /// @notice Exclusive wall-clock end of selection; silence does not appoint a contractor.
    uint256 public immutable selectionDeadline;
    /// @notice Immutable gross budget ceiling, in settlement-token base units.
    uint256 public immutable budget;
    /// @notice Exact-transfer, non-rebasing settlement token; amounts use its base units.
    IERC20 public immutable usdc;
    /// @notice Underlying Organizer-mode request whose authority is this ownerless Community policy.
    ISponsoredRequest public immutable request;
    /// @notice New single-use current-Admin approval contract for these exact terms and historical cutoff.
    SponsoredCommunityConsent public immutable consent;
    /// @notice Chain/instance-bound commitment to this policy and its fixed dependencies/terms.
    bytes32 public immutable policyHash;
    /// @notice Hash of the complete ordered additional conflict roster committed to Admin consent.
    bytes32 public immutable reviewConflictHash;

    /* ========== FROZEN ELECTORATE AND DECISIONS ========== */

    /// @notice Whether the human organizer funded this policy and its child after Admin consent.
    bool public funded;
    /// @notice Whether every application has been processed and the denominator is frozen.
    bool public electorateSealed;
    /// @notice Number of applications processed for exclusions, including withdrawn and losing entries.
    uint256 public processedApplications;
    /// @notice Distinct excluded addresses that actually belonged to the original historical cohort.
    uint256 public excludedPopulation;
    /// @notice Historical population minus eligible conflicts; finalized only when electorateSealed is true.
    uint256 public eligiblePopulation;
    /// @notice After sealing, max(floor(eligiblePopulation / 2) + 1, 3); zero beforehand. If population is below three no quorum is possible.
    uint256 public threshold;
    /// @notice Cumulative original-sponsor refund already paid; prevents replay after third-party relays.
    uint256 public refundedToOrganizer;
    /// @notice Order-sensitive commitment to recorded candidate/reject-all ballots.
    bytes32 public selectionDigest;
    /// @notice Addresses barred for this order, independent of whether they were historical Members.
    mapping(address => bool) public excluded;
    /// @notice Voter-address to candidate ID plus one; zero is unvoted, one means reject all.
    mapping(address => uint256) public selectionBallots;
    /// @notice Candidate ID to distinct ballots; candidate zero is the reject-all option.
    mapping(uint256 => uint256) public selectionVotes;
    /// @notice Monotonic review ID to approval/rejection counts, ballot digest and execution flag.
    mapping(uint256 => V4Types.JuryTally) public tallies;
    /// @notice Review ID and voter address to encoding: zero unvoted, one approve, two reject.
    mapping(uint256 => mapping(address => uint8)) public milestoneBallots;

    /* ========== CONSTRUCTION AND ADMIN CONSENT ========== */

    /**
     * @notice Authenticates historical membership through the fixed origin, excludes initial conflicts and constructs exact-request Admin consent.
     * @param organizer_ Fixed original organizer; may be an ownerless Community policy for an underlying request.
     * @param requests_ Fixed reviewed underlying request registry used by this Community path.
     * @param origin_ Exact trusted Hub-construction origin; not a per-request user-selected root.
     * @param community_ Reviewed active Community Hub; arbitrary getters do not certify its identity.
     * @param snapshotBlock_ Strictly past eligible-cohort cutoff agreed before application intake.
     * @param consentExpiresAt Exclusive wall-clock Admin consent expiry, no later than intake close.
     * @param terms Complete fixed order/request terms; validation applies before any funding.
     */
    constructor(
        address organizer_,
        ISponsoredRequestRegistry requests_,
        ICommunitySnapshotHubDeployer origin_,
        address community_,
        uint256 snapshotBlock_,
        uint256 consentExpiresAt,
        V4Types.RequestTerms memory terms
    ) {
        if (
            organizer_ == address(0) || organizer_ == address(this) ||
            address(requests_).code.length == 0 || address(origin_).code.length == 0 ||
            terms.mode != DecisionMode.Community || consentExpiresAt > terms.applicationDeadline
        ) {
            revert InvalidCommunityPolicy();
        }

        ICommunityMembershipSnapshot history = ICommunityMembershipSnapshot(origin_.membershipOf(community_));

        if (snapshotBlock_ < history.snapshotStartBlock() || snapshotBlock_ >= block.number) {
            revert InvalidCommunityPolicy();
        }

        uint256 population = history.getPastEligibleMemberCount(snapshotBlock_);

        if (population < 3) {
            revert InvalidCommunityPolicy();
        }

        registry = msg.sender;
        organizer = organizer_;
        community = ICommunityHub(community_);
        origin = origin_;
        membership = history;
        snapshotBlock = snapshotBlock_;
        originalPopulation = population;
        applicationDeadline = terms.applicationDeadline;
        selectionDeadline = terms.selectionDeadline;
        budget = terms.budget;
        usdc = IERC20(terms.token);

        _exclude(organizer_);
        _exclude(terms.feeReceiver);

        uint256 conflictCount = requests_.reviewConflictCount();

        if (conflictCount > MAX_REVIEW_CONFLICTS) {
            revert InvalidCommunityPolicy();
        }

        address[] memory conflicts = new address[](conflictCount);

        for (uint256 i; i < conflictCount; ++i) {
            address account = requests_.reviewConflictAt(i);
            conflicts[i] = account;
            _exclude(account);
        }

        // The reviewed revenue registry exposes the immutable router's complete
        // payee roster. _exclude subtracts historical conflicts once, even when
        // a payee is also the organizer or later becomes a withdrawn applicant.
        bytes32 conflictsHash = keccak256(abi.encode(conflicts));
        reviewConflictHash = conflictsHash;

        if (population - excludedPopulation < 3) {
            revert InvalidCommunityPolicy();
        }

        // The fixed contract, not the human organizer, controls this existing kernel.
        terms.mode = DecisionMode.Organizer;
        ISponsoredRequest base = requests_.createRequest(terms, new address[](0), 0);
        request = base;
        policyHash = keccak256(abi.encode(
            "BERT_V4_COMMUNITY_REQUEST_V1", block.chainid, address(this), msg.sender,
            organizer_, address(origin_), community_, snapshotBlock_, population, base.requestHash(), conflictsHash
        ));
        SponsoredCommunityConsent approval = new SponsoredCommunityConsent(
            community_, address(this), policyHash, snapshotBlock_, consentExpiresAt
        );
        consent = approval;

        emit CommunityRequestCreated(organizer_, community_, address(base), address(approval), snapshotBlock_, population);
    }

    /// @inheritdoc ISponsoredCommunityRequest
    function fund(address[] calldata approvingAdmins) external nonReentrant {
        if (msg.sender != organizer) {
            revert Unauthorized();
        }
        if (funded) {
            revert InvalidState();
        }
        if (block.timestamp >= applicationDeadline) {
            revert DeadlinePassed();
        }

        funded = true;
        consent.consume(approvingAdmins);

        uint256 beforeBalance = usdc.balanceOf(address(this));
        uint256 beforeOrganizer = usdc.balanceOf(organizer);
        usdc.safeTransferFrom(msg.sender, address(this), budget);

        if (
            usdc.balanceOf(address(this)) != beforeBalance + budget ||
            usdc.balanceOf(organizer) + budget != beforeOrganizer
        ) {
            revert UnsupportedTransfer();
        }

        usdc.forceApprove(address(request), budget);
        request.fund();
        usdc.forceApprove(address(request), 0);

        if (usdc.balanceOf(address(this)) != beforeBalance) {
            revert UnsupportedTransfer();
        }
    }

    /* ========== BOUNDED, COMPLETE CONFLICT EXCLUSION ========== */

    /// @inheritdoc ISponsoredCommunityRequest
    function processApplications(uint256 batchSize) external nonReentrant {
        if (!funded || request.status() != RequestStatus.Open) {
            revert InvalidState();
        }
        if (block.timestamp < applicationDeadline) {
            revert DeadlineNotReached();
        }
        if (electorateSealed) {
            revert CommunityElectorateAlreadySealed();
        }
        if (batchSize == 0 || batchSize > MAX_BATCH) {
            revert InvalidCommunityBatch();
        }

        uint256 count = request.applicationCount();
        uint256 end = processedApplications + batchSize;

        if (end > count) {
            end = count;
        }

        for (uint256 i = processedApplications; i < end; ++i) {
            // Withdrawn/losing/non-member applications are deliberately not skipped.
            _exclude(request.getApplication(i + 1).executor);
        }

        processedApplications = end;
        emit ElectorateProgress(end, excludedPopulation);

        if (end == count) {
            eligiblePopulation = originalPopulation - excludedPopulation;
            uint256 majority = eligiblePopulation / 2 + 1;
            // Fewer than three eligible non-conflicted addresses makes quorum impossible;
            // it does not lower the threshold or silently approve the request.
            threshold = majority < 3 ? 3 : majority;
            electorateSealed = true;

            emit ElectorateSealed(eligiblePopulation, threshold);
        }
    }

    /* ========== ONE IMMUTABLE SELECTION BALLOT PER MEMBER ========== */

    /// @inheritdoc ISponsoredCommunityRequest
    function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external nonReentrant {
        _checkSelection();
        _checkVoter(msg.sender);
        _checkCandidate(applicationId);

        if (reasonHash == bytes32(0)) {
            revert InvalidReason();
        }
        if (selectionBallots[msg.sender] != 0) {
            revert AlreadyVoted();
        }

        selectionBallots[msg.sender] = applicationId + 1;
        selectionVotes[applicationId]++;
        selectionDigest = keccak256(abi.encode(selectionDigest, msg.sender, applicationId, reasonHash));

        emit CommunitySelectionVote(msg.sender, applicationId, reasonHash);
    }

    /// @inheritdoc ISponsoredCommunityRequest
    function executeSelection(uint256 applicationId) external nonReentrant {
        _checkSelection();
        _checkCandidate(applicationId);

        if (selectionVotes[applicationId] < threshold) {
            revert QuorumNotReached();
        }

        bytes32 decisionHash = keccak256(abi.encode(policyHash, applicationId, selectionVotes[applicationId], selectionDigest));
        request.selectApplication(applicationId, decisionHash);

        emit CommunitySelectionExecuted(applicationId, decisionHash);
    }

    /* ========== PER-PROOF MILESTONE BALLOTS ========== */

    /// @inheritdoc ISponsoredCommunityRequest
    function castMilestoneVote(
        uint256 milestone,
        uint256 reviewId,
        MilestoneDecision decision,
        bytes32 reasonHash
    ) external nonReentrant {
        _checkReview(milestone, reviewId);
        _checkVoter(msg.sender);

        if (reasonHash == bytes32(0)) {
            revert InvalidReason();
        }
        if (milestoneBallots[reviewId][msg.sender] != 0) {
            revert AlreadyVoted();
        }

        milestoneBallots[reviewId][msg.sender] = uint8(decision) + 1;
        V4Types.JuryTally storage tally = tallies[reviewId];

        if (decision == MilestoneDecision.Approve) {
            tally.approvals++;
        } else {
            tally.rejections++;
        }

        tally.ballotDigest = keccak256(abi.encode(tally.ballotDigest, msg.sender, decision, reasonHash));

        emit CommunityMilestoneVote(msg.sender, reviewId, decision, reasonHash);
    }

    /// @inheritdoc ISponsoredCommunityRequest
    function executeMilestoneDecision(uint256 milestone, uint256 reviewId) external nonReentrant {
        _checkReview(milestone, reviewId);
        V4Types.JuryTally storage tally = tallies[reviewId];
        MilestoneDecision decision = MilestoneDecision.Approve;

        if (tally.approvals >= threshold) {
            decision = MilestoneDecision.Approve;
        } else if (tally.rejections >= threshold) {
            decision = MilestoneDecision.Reject;
        } else {
            revert QuorumNotReached();
        }

        tally.executed = true;
        ISponsoredMilestoneEscrow escrow = request.deliveryEscrow();
        bytes32 decisionHash = keccak256(abi.encode(
            policyHash, address(escrow), milestone, reviewId, escrow.proofHash(),
            decision, tally.approvals, tally.rejections, tally.ballotDigest
        ));
        escrow.decide(milestone, reviewId, decision, decisionHash);

        emit CommunityMilestoneExecuted(reviewId, decision, decisionHash);
    }

    /* ========== FIXED ORGANIZER REFUNDS, INCLUDING THIRD-PARTY RELAYS ========== */

    /// @inheritdoc ISponsoredCommunityRequest
    function withdrawOrganizerRefund() external nonReentrant {
        uint256 entitlement = organizerRefundEntitlement();

        if (entitlement <= refundedToOrganizer) {
            revert NothingToWithdraw();
        }

        uint256 amount = entitlement - refundedToOrganizer;
        refundedToOrganizer = entitlement;

        if (request.status() == RequestStatus.Awarded) {
            ISponsoredMilestoneEscrow escrow = request.deliveryEscrow();

            if (
                escrow.status() == EscrowStatus.Terminated &&
                request.deliveryRefundRecorded() < escrow.budget() - escrow.approvedGross()
            ) {
                request.collectDeliveryRefund();
            }
        }
        if (request.refundCredit() != 0) {
            request.withdrawRefund();
        }

        uint256 beforeBalance = usdc.balanceOf(address(this));
        uint256 beforeOrganizer = usdc.balanceOf(organizer);

        if (beforeBalance < amount) {
            revert CustodyShortfall();
        }

        usdc.safeTransfer(organizer, amount);

        if (
            usdc.balanceOf(address(this)) + amount != beforeBalance ||
            usdc.balanceOf(organizer) != beforeOrganizer + amount
        ) {
            revert UnsupportedTransfer();
        }

        emit OrganizerRefundWithdrawn(organizer, amount);
    }

    /**
     * @notice Computes the original human sponsor cumulative unused-budget entitlement, independent of live token balances or prior relays.
     * @return amount Computes the original human sponsor cumulative unused-budget entitlement, independent of live token balances or prior relays.
     */
    function organizerRefundEntitlement() public view returns (uint256 amount) {
        if (!funded) {
            return 0;
        }
        RequestStatus state = request.status();

        if (state == RequestStatus.Closed) {
            return budget;
        }
        if (state == RequestStatus.Awarded) {
            ISponsoredMilestoneEscrow escrow = request.deliveryEscrow();
            amount = budget - escrow.budget();

            if (escrow.status() == EscrowStatus.Terminated) {
                amount += escrow.budget() - escrow.approvedGross();
            }
        }
    }

    /* ========== HISTORICAL ELIGIBILITY AND PHASE GUARDS ========== */

    /**
     * @notice Checks historical membership and currently recorded exclusions only; not sealing, phase, pause or proof availability.
     * @param account Address whose membership/role/roster status is queried.
     * @return Checks historical membership and currently recorded exclusions only; not sealing, phase, pause or proof availability.
     */
    function isEligibleVoter(address account) public view returns (bool) {
        return !excluded[account] && membership.getPastEligibleMember(account, snapshotBlock);
    }

    /**
     * @dev Records an address exclusion once and subtracts it from population only if historically eligible.
     * @param account Address whose membership/role/roster status is queried.
     */
    function _exclude(address account) private {
        if (!excluded[account]) {
            excluded[account] = true;

            if (membership.getPastEligibleMember(account, snapshotBlock)) {
                excludedPopulation++;
            }
        }
    }

    /**
     * @dev Rejects an address absent from the historical non-conflicted electorate.
     * @param account Address whose membership/role/roster status is queried.
     */
    function _checkVoter(address account) private view {
        if (!isEligibleVoter(account)) {
            revert CommunityVoterRequired(account);
        }
    }

    /// @dev Requires the authenticated Community to be active; does not pause wall-clock deadlines.
    function _checkActive() private view {
        if (community.communityStatus() != CommunityTypes.CommunityStatus.Active) {
            revert InvalidCommunityPolicy();
        }
    }

    /// @dev Requires sealed electorate, Open child, selection window and active Community.
    function _checkSelection() private view {
        if (!electorateSealed) {
            revert CommunityElectorateNotSealed();
        }
        if (request.status() != RequestStatus.Open) {
            revert InvalidState();
        }
        if (block.timestamp < applicationDeadline) {
            revert DeadlineNotReached();
        }
        if (block.timestamp >= selectionDeadline) {
            revert DeadlinePassed();
        }

        _checkActive();
    }

    /**
     * @dev Permits reject-all zero; otherwise requires a live application not submitted by the human organizer.
     * @param applicationId One-based candidate ID, or zero where the action permits reject-all.
     */
    function _checkCandidate(uint256 applicationId) private view {
        if (applicationId != 0) {
            V4Types.Application memory application = request.getApplication(applicationId);

            if (application.withdrawn || application.executor == organizer) {
                revert InvalidApplication();
            }
        }
    }

    /**
     * @dev Requires sealed electorate, Awarded child, active Community and the live unexecuted proof before its fixed deadline.
     * @param milestone Zero-based milestone index that must match the live delivery stage.
     * @param reviewId Monotonic proof-attempt ID, not a milestone number.
     */
    function _checkReview(uint256 milestone, uint256 reviewId) private view {
        if (!electorateSealed || request.status() != RequestStatus.Awarded) {
            revert InvalidReview();
        }
        ISponsoredMilestoneEscrow escrow = request.deliveryEscrow();

        if (
            escrow.status() != EscrowStatus.InReview || escrow.currentMilestone() != milestone ||
            escrow.reviewId() != reviewId || tallies[reviewId].executed
        ) {
            revert InvalidReview();
        }
        if (block.timestamp >= escrow.reviewDeadline()) {
            revert DeadlinePassed();
        }

        _checkActive();
    }
}
