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
import {ISponsoredRequest} from "../interfaces/ISponsoredRequest.sol";
import {ISponsoredMilestoneEscrow} from "../interfaces/ISponsoredMilestoneEscrow.sol";
import {ISponsoredOrderDeployer} from "../interfaces/ISponsoredOrderDeployer.sol";
import {V4Types} from "../libraries/V4Types.sol";
import {DecisionMode, RequestStatus} from "../utils/RequestEnums.sol";
import {EscrowStatus} from "../utils/EscrowEnums.sol";
import {
    InvalidTerms, InvalidState, InvalidPolicy, InvalidApplication, AlreadyApplied,
    Unauthorized, DeadlinePassed, DeadlineNotReached, InvalidEvidence, InvalidReason,
    AlreadyVoted, QuorumNotReached, NothingToWithdraw, UnsupportedTransfer, CustodyShortfall
} from "../utils/V4Errors.sol";

/**
 * @title SponsoredRequest
 * @notice One prefunded brief, competing proposals and a single delivery award.
 * @dev Deploy through a verified registry with pinned constructor helpers. This
 * contract is the child's refund sponsor, not the economic organizer.
 * All refunds can only leave this wrapper for the fixed organizer.
 * @custom:version 1.0.0
 */
contract SponsoredRequest is ISponsoredRequest, ReentrancyGuard {
    using SafeERC20 for IERC20;

    /* ========== CONSTANTS ========== */

    /// @notice Maximum permitted duration of any bounded order window: 90 days.
    uint256 public constant MAX_WINDOW = 90 days;
    /// @notice Maximum fixed delivery stages per application/order: eight.
    uint256 public constant MAX_MILESTONES = 8;

    /* ========== FIXED CONFIGURATION ========== */

    /// @inheritdoc ISponsoredRequest
    address public immutable override registry;
    /// @inheritdoc ISponsoredRequest
    address public immutable override organizer;
    /// @inheritdoc ISponsoredRequest
    bytes32 public immutable override requestHash;
    /// @inheritdoc ISponsoredRequest
    uint256 public immutable override threshold;
    /// @notice Exact-transfer, non-rebasing settlement token; amounts use its base units.
    IERC20 public immutable usdc;
    /// @notice Fixed stateless Organizer escrow constructor helper; receives no allowance.
    ISponsoredOrderDeployer public immutable escrowDeployer;
    /// @notice Fixed stateless Jury/escrow constructor helper; receives no allowance.
    ISponsoredOrderDeployer public immutable juryDeployer;

    /// @dev Private immutable-by-API request terms copied at construction.
    V4Types.RequestTerms private _terms;
    /// @dev Ordered, fixed juror roster; address inequality does not establish independent people.
    address[] private _jurors;
    /// @inheritdoc ISponsoredRequest
    mapping(address => bool) public override isJuror;

    /* ========== APPLICATIONS, SELECTION AND CUSTODY ========== */

    /// @inheritdoc ISponsoredRequest
    RequestStatus public override status;
    /// @inheritdoc ISponsoredRequest
    uint256 public override applicationCount;
    /// @inheritdoc ISponsoredRequest
    uint256 public override selectedApplication;
    /// @inheritdoc ISponsoredRequest
    ISponsoredMilestoneEscrow public override deliveryEscrow;
    /// @inheritdoc ISponsoredRequest
    address public override deliveryPolicy;
    /// @inheritdoc ISponsoredRequest
    uint256 public override reservedBudget;
    /// @inheritdoc ISponsoredRequest
    uint256 public override refundCredit;
    /// @inheritdoc ISponsoredRequest
    uint256 public override deliveryRefundRecorded;
    /// @notice Order-sensitive commitment to recorded candidate/reject-all ballots.
    bytes32 public selectionDigest;

    /// @dev One immutable application record per nonzero ID, except its withdrawal flag.
    mapping(uint256 => V4Types.Application) private _applications;
    /// @dev Ordered immutable delivery schedule per submitted application ID.
    mapping(uint256 => V4Types.Milestone[]) private _applicationMilestones;
    /// @inheritdoc ISponsoredRequest
    mapping(address => uint256) public override applicationOf;
    // Encoded as candidate ID + 1; candidate zero means reject every application.
    /// @inheritdoc ISponsoredRequest
    mapping(address => uint256) public override selectionBallots;
    /// @inheritdoc ISponsoredRequest
    mapping(uint256 => uint256) public override selectionVotes;

    /* ========== CONSTRUCTOR ========== */

    /**
     * @notice Pins an isolated draft brief, roster, windows and construction helpers; no budget is transferred.
     * @param organizer_ Fixed original organizer; may be an ownerless Community policy for an underlying request.
     * @param terms Complete fixed order/request terms; validation applies before any funding.
     * @param jurors Unique fixed Jury roster; Organizer helper/mode requires an empty list.
     * @param requiredVotes Fixed strict-majority threshold over the entire Jury roster.
     * @param escrowDeployer_ Reviewed stateless Organizer order helper; generic registry pins exact runtime code.
     * @param juryDeployer_ Reviewed stateless Jury order helper; generic registry pins exact runtime code.
     */
    constructor(
        address organizer_,
        V4Types.RequestTerms memory terms,
        address[] memory jurors,
        uint256 requiredVotes,
        ISponsoredOrderDeployer escrowDeployer_,
        ISponsoredOrderDeployer juryDeployer_
    ) {
        if (
            organizer_ == address(0) || organizer_ == address(this) ||
            terms.token.code.length == 0 || terms.feeReceiver == address(0) ||
            terms.feeReceiver == address(this) || terms.feeBps > 10_000 ||
            terms.feeReceiver == msg.sender || terms.feeReceiver == terms.token ||
            terms.feeReceiver == address(escrowDeployer_) || terms.feeReceiver == address(juryDeployer_) ||
            terms.budget == 0 || terms.briefHash == bytes32(0) ||
            terms.applicationDeadline <= block.timestamp ||
            terms.applicationDeadline - block.timestamp > MAX_WINDOW ||
            terms.selectionDeadline <= terms.applicationDeadline ||
            terms.selectionDeadline - terms.applicationDeadline > MAX_WINDOW ||
            !_validWindow(terms.acceptanceWindow) || !_validWindow(terms.reviewWindow) ||
            !_validWindow(terms.reviewGraceWindow) || !_validWindow(terms.correctionWindow) ||
            !_validWindow(terms.nextMilestoneStartWindow) ||
            address(escrowDeployer_).code.length == 0 || address(juryDeployer_).code.length == 0
        ) {
            revert InvalidTerms();
        }

        if (terms.mode == DecisionMode.Organizer) {
            if (jurors.length != 0 || requiredVotes != 0) {
                revert InvalidPolicy();
            }
        } else if (terms.mode == DecisionMode.Jury) {
            if (
                jurors.length < 3 || jurors.length > 16 ||
                requiredVotes <= jurors.length / 2 || requiredVotes > jurors.length
            ) {
                revert InvalidPolicy();
            }
        } else {
            // A Community label without a genuine electorate is not governance.
            revert InvalidPolicy();
        }

        for (uint256 i; i < jurors.length; ++i) {
            address juror = jurors[i];

            if (
                juror == address(0) || juror == organizer_ || juror == terms.feeReceiver ||
                juror == terms.token || juror == address(this) || juror == msg.sender ||
                juror == address(escrowDeployer_) || juror == address(juryDeployer_) ||
                isJuror[juror]
            ) {
                revert InvalidPolicy();
            }

            isJuror[juror] = true;
            _jurors.push(juror);
        }

        registry = msg.sender;
        organizer = organizer_;
        threshold = requiredVotes;
        usdc = IERC20(terms.token);
        escrowDeployer = escrowDeployer_;
        juryDeployer = juryDeployer_;
        _terms = terms;

        requestHash = keccak256(abi.encode(
            block.chainid, address(this), msg.sender, organizer_, terms,
            jurors, requiredVotes, address(escrowDeployer_), address(juryDeployer_)
        ));
    }

    /* ========== FUNDING AND APPLICATIONS ========== */

    /// @inheritdoc ISponsoredRequest
    function fund() external nonReentrant {
        if (msg.sender != organizer) {
            revert Unauthorized();
        }
        if (status != RequestStatus.AwaitingFunding) {
            revert InvalidState();
        }
        _checkApplicationWindow();

        uint256 beforeRequest = usdc.balanceOf(address(this));
        uint256 beforeOrganizer = usdc.balanceOf(organizer);

        status = RequestStatus.Open;
        reservedBudget = _terms.budget;
        usdc.safeTransferFrom(msg.sender, address(this), reservedBudget);

        if (
            usdc.balanceOf(address(this)) != beforeRequest + reservedBudget ||
            usdc.balanceOf(organizer) + reservedBudget != beforeOrganizer
        ) {
            revert UnsupportedTransfer();
        }

        emit RequestFunded(organizer, reservedBudget);
    }

    /// @inheritdoc ISponsoredRequest
    function submitApplication(
        bytes32 proposalHash,
        bytes32 agreementHash,
        V4Types.Milestone[] calldata milestones
    ) external nonReentrant {
        if (status != RequestStatus.Open) {
            revert InvalidState();
        }
        _checkApplicationWindow();

        if (
            msg.sender == organizer || msg.sender == _terms.feeReceiver || isJuror[msg.sender] ||
            msg.sender == address(this) || msg.sender == registry || msg.sender == address(usdc) ||
            msg.sender == address(escrowDeployer) || msg.sender == address(juryDeployer)
        ) {
            revert Unauthorized();
        }
        if (applicationOf[msg.sender] != 0) {
            revert AlreadyApplied();
        }
        if (proposalHash == bytes32(0) || agreementHash == bytes32(0)) {
            revert InvalidEvidence();
        }
        if (milestones.length == 0 || milestones.length > MAX_MILESTONES) {
            revert InvalidTerms();
        }

        uint256 price = 0;
        uint256 applicationId = ++applicationCount;

        for (uint256 i; i < milestones.length; ++i) {
            V4Types.Milestone calldata milestone = milestones[i];

            if (
                milestone.grossAmount == 0 || milestone.requirementsHash == bytes32(0) ||
                !_validWindow(milestone.deliveryWindow)
            ) {
                revert InvalidTerms();
            }

            price += milestone.grossAmount;
            _applicationMilestones[applicationId].push(milestone);
        }

        if (price > _terms.budget) {
            revert InvalidTerms();
        }

        bytes32 scheduleHash = keccak256(abi.encode(milestones));

        applicationOf[msg.sender] = applicationId;
        _applications[applicationId] = V4Types.Application({
            executor: msg.sender,
            proposalHash: proposalHash,
            agreementHash: agreementHash,
            scheduleHash: scheduleHash,
            price: price,
            withdrawn: false
        });

        emit ApplicationSubmitted(applicationId, msg.sender, proposalHash, agreementHash, scheduleHash, price);
    }

    /// @inheritdoc ISponsoredRequest
    function withdrawApplication(uint256 applicationId) external nonReentrant {
        if (status != RequestStatus.Open) {
            revert InvalidState();
        }
        _checkApplicationWindow();
        if (applicationId == 0) {
            revert InvalidApplication();
        }
        _checkCandidate(applicationId);

        V4Types.Application storage application = _applications[applicationId];

        if (msg.sender != application.executor) {
            revert Unauthorized();
        }

        application.withdrawn = true;

        emit ApplicationWithdrawn(applicationId);
    }

    /* ========== CONTEST SELECTION ========== */

    /// @inheritdoc ISponsoredRequest
    function selectApplication(uint256 applicationId, bytes32 reasonHash) external nonReentrant {
        if (_terms.mode != DecisionMode.Organizer || msg.sender != organizer) {
            revert Unauthorized();
        }
        _checkSelectionWindow();
        _checkCandidate(applicationId);

        if (reasonHash == bytes32(0)) {
            revert InvalidReason();
        }

        _select(applicationId, reasonHash);
    }

    /// @inheritdoc ISponsoredRequest
    function castSelectionVote(uint256 applicationId, bytes32 reasonHash) external nonReentrant {
        if (_terms.mode != DecisionMode.Jury || !isJuror[msg.sender]) {
            revert Unauthorized();
        }
        _checkSelectionWindow();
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

        emit SelectionVoteCast(msg.sender, applicationId, reasonHash);
    }

    /// @inheritdoc ISponsoredRequest
    function executeSelection(uint256 applicationId) external nonReentrant {
        if (_terms.mode != DecisionMode.Jury) {
            revert InvalidPolicy();
        }
        _checkSelectionWindow();
        _checkCandidate(applicationId);

        if (selectionVotes[applicationId] < threshold) {
            revert QuorumNotReached();
        }

        bytes32 decisionHash = keccak256(abi.encode(
            requestHash, applicationId, selectionVotes[applicationId], selectionDigest
        ));

        _select(applicationId, decisionHash);
    }

    /* ========== EXPIRY AND ORGANIZER REFUNDS ========== */

    /// @inheritdoc ISponsoredRequest
    function expire() external nonReentrant {
        if (status != RequestStatus.AwaitingFunding && status != RequestStatus.Open) {
            revert InvalidState();
        }

        uint256 deadline = status == RequestStatus.AwaitingFunding
            ? _terms.applicationDeadline
            : _terms.selectionDeadline;

        if (block.timestamp < deadline) {
            revert DeadlineNotReached();
        }

        _close();
    }

    /// @inheritdoc ISponsoredRequest
    function collectDeliveryRefund() external nonReentrant {
        if (status != RequestStatus.Awarded || deliveryEscrow.status() != EscrowStatus.Terminated) {
            revert InvalidState();
        }

        uint256 totalRefund = deliveryEscrow.budget() - deliveryEscrow.approvedGross();

        if (totalRefund <= deliveryRefundRecorded) {
            revert NothingToWithdraw();
        }

        uint256 amount = totalRefund - deliveryRefundRecorded;

        deliveryRefundRecorded = totalRefund;
        refundCredit += amount;

        // A third party may have already relayed the fixed-payee kernel withdrawal.
        if (deliveryEscrow.credits(address(this)) != 0) {
            deliveryEscrow.withdraw(address(this));
        }
        if (usdc.balanceOf(address(this)) < reservedBudget + refundCredit) {
            revert CustodyShortfall();
        }

        emit DeliveryRefundCollected(amount);
    }

    /// @inheritdoc ISponsoredRequest
    function withdrawRefund() external nonReentrant {
        uint256 amount = refundCredit;

        if (amount == 0) {
            revert NothingToWithdraw();
        }

        uint256 beforeRequest = usdc.balanceOf(address(this));
        uint256 beforeOrganizer = usdc.balanceOf(organizer);

        if (beforeRequest < reservedBudget + amount) {
            revert CustodyShortfall();
        }

        refundCredit = 0;
        usdc.safeTransfer(organizer, amount);

        if (
            usdc.balanceOf(address(this)) + amount != beforeRequest ||
            usdc.balanceOf(organizer) != beforeOrganizer + amount
        ) {
            revert UnsupportedTransfer();
        }

        emit RefundWithdrawn(organizer, amount);
    }

    /* ========== VIEWS ========== */

    /// @inheritdoc ISponsoredRequest
    function getTerms() external view returns (V4Types.RequestTerms memory) {
        return _terms;
    }

    /// @inheritdoc ISponsoredRequest
    function getApplication(uint256 applicationId) external view returns (V4Types.Application memory) {
        if (applicationId == 0 || applicationId > applicationCount) {
            revert InvalidApplication();
        }

        return _applications[applicationId];
    }

    /// @inheritdoc ISponsoredRequest
    function getApplicationMilestones(uint256 applicationId) external view returns (V4Types.Milestone[] memory) {
        if (applicationId == 0 || applicationId > applicationCount) {
            revert InvalidApplication();
        }

        return _applicationMilestones[applicationId];
    }

    /// @inheritdoc ISponsoredRequest
    function jurorCount() external view returns (uint256) {
        return _jurors.length;
    }

    /// @inheritdoc ISponsoredRequest
    function jurorAt(uint256 index) external view returns (address) {
        return _jurors[index];
    }

    /* ========== INTERNAL TRANSITIONS ========== */

    /**
     * @dev Atomically closes reject-all or deploys/funds the winning child, records price savings as refund and clears its exact allowance.
     * @param applicationId One-based candidate ID, or zero where the action permits reject-all.
     * @param reasonHash Nonzero commitment to readable decision rationale.
     */
    function _select(uint256 applicationId, bytes32 reasonHash) private {
        emit SelectionDecided(applicationId, reasonHash);

        if (applicationId == 0) {
            _close();
            return;
        }

        V4Types.Application memory application = _applications[applicationId];
        V4Types.EscrowTerms memory terms = V4Types.EscrowTerms({
            sponsor: address(this),
            executor: application.executor,
            decisionAuthority: _terms.mode == DecisionMode.Organizer ? organizer : address(0),
            feeReceiver: _terms.feeReceiver,
            feeBps: _terms.feeBps,
            agreementHash: application.agreementHash,
            acceptBy: block.timestamp + _terms.acceptanceWindow,
            reviewWindow: _terms.reviewWindow,
            reviewGraceWindow: _terms.reviewGraceWindow,
            correctionWindow: _terms.correctionWindow,
            nextMilestoneStartWindow: _terms.nextMilestoneStartWindow
        });

        uint256 beforeRequest = usdc.balanceOf(address(this));

        if (beforeRequest < reservedBudget + refundCredit) {
            revert CustodyShortfall();
        }

        status = RequestStatus.Awarded;
        selectedApplication = applicationId;
        refundCredit += reservedBudget - application.price;
        reservedBudget = 0;

        ISponsoredOrderDeployer deployer = _terms.mode == DecisionMode.Organizer ? escrowDeployer : juryDeployer;

        (deliveryEscrow, deliveryPolicy) = deployer.deployOrder(
            usdc, terms, _applicationMilestones[applicationId], _jurors, threshold
        );

        usdc.forceApprove(address(deliveryEscrow), application.price);
        // Only the child receives a transient exact-price allowance. Award state,
        // credit allocation and helper construction all roll back if funding fails.
        deliveryEscrow.fund();
        usdc.forceApprove(address(deliveryEscrow), 0);

        if (usdc.balanceOf(address(this)) + application.price != beforeRequest) {
            revert UnsupportedTransfer();
        }

        emit RequestAwarded(applicationId, address(deliveryEscrow), deliveryPolicy, application.price);
    }

    /// @dev Moves the remaining pre-award reservation into organizer refund credit without transferring tokens.
    function _close() private {
        uint256 refund = reservedBudget;

        reservedBudget = 0;
        refundCredit += refund;
        status = RequestStatus.Closed;

        emit RequestClosed(refund);
    }

    /* ========== VALIDATION HELPERS ========== */

    /// @dev Requires the current wall-clock time to precede the exclusive intake deadline.
    function _checkApplicationWindow() private view {
        if (block.timestamp >= _terms.applicationDeadline) {
            revert DeadlinePassed();
        }
    }

    /// @dev Requires Open state and the half-open interval from intake close to selection close.
    function _checkSelectionWindow() private view {
        if (status != RequestStatus.Open) {
            revert InvalidState();
        }
        if (block.timestamp < _terms.applicationDeadline) {
            revert DeadlineNotReached();
        }
        if (block.timestamp >= _terms.selectionDeadline) {
            revert DeadlinePassed();
        }
    }

    /**
     * @dev Rejects unknown or withdrawn candidates; zero deliberately represents reject-all.
     * @param applicationId One-based candidate ID, or zero where the action permits reject-all.
     */
    function _checkCandidate(uint256 applicationId) private view {
        if (applicationId > applicationCount || _applications[applicationId].withdrawn) {
            revert InvalidApplication();
        }
    }

    /**
     * @dev Checks a positive bounded duration no longer than MAX_WINDOW.
     * @param value Duration in seconds to validate against the positive MAX_WINDOW bound.
     * @return True only for a positive duration no longer than MAX_WINDOW.
     */
    function _validWindow(uint256 value) private pure returns (bool) {
        return value != 0 && value <= MAX_WINDOW;
    }
}
