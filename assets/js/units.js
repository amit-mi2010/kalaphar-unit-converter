"use strict";
const groups=[
["Everyday measurements",[
["Length","↔","Distance and linear measurements","Meter|m|1;Kilometer|km|1000;Centimeter|cm|0.01;Millimeter|mm|0.001;Micrometer|µm|1e-6;Nanometer|nm|1e-9;Inch|in|0.0254;Foot|ft|0.3048;Yard / Gaj|yd|0.9144;Mile|mi|1609.344;Nautical mile|nmi|1852;Chain|ch|20.1168;Furlong|fur|201.168",0,7],
["Area","▧","Land, surface and property measurements","Square meter|m²|1;Square kilometer|km²|1e6;Square centimeter|cm²|0.0001;Square millimeter|mm²|1e-6;Square foot|ft²|0.09290304;Square inch|in²|0.00064516;Square yard / Gaj|yd²|0.83612736;Acre|ac|4046.8564224;Hectare|ha|10000;Square mile|mi²|2589988.110336;Cent|cent|40.468564224;Guntha|guntha|101.17141056;Custom local bigha|bigha|custom;Custom biswa (1/20 bigha)|biswa|biswa",7,4],
["Weight / Mass","⚖","Mass and everyday weight units","Kilogram|kg|1;Gram|g|0.001;Milligram|mg|1e-6;Microgram|µg|1e-9;Metric tonne|t|1000;Quintal|q|100;Pound|lb|0.45359237;Ounce|oz|0.028349523125;Stone|st|6.35029318;Carat|ct|0.0002;US short ton|US ton|907.18474;UK long ton|UK ton|1016.0469088;Troy ounce|oz t|0.0311034768",0,6],
["Volume","◉","Capacity and three-dimensional space","Liter|L|0.001;Milliliter|mL|1e-6;Cubic meter|m³|1;Cubic centimeter|cm³|1e-6;Cubic foot|ft³|0.028316846592;Cubic inch|in³|0.000016387064;Cubic yard|yd³|0.764554857984;US gallon|gal US|0.003785411784;UK gallon|gal UK|0.00454609;US fluid ounce|fl oz US|0.0000295735295625;UK fluid ounce|fl oz UK|0.0000284130625;US cup|cup US|0.0002365882365;Metric cup|cup metric|0.00025;US tablespoon|tbsp US|0.00001478676478125;US teaspoon|tsp US|0.00000492892159375;US liquid pint|pt US|0.000473176473;US liquid quart|qt US|0.000946352946;Oil barrel|bbl|0.158987294928",0,7],
["Temperature","°","Temperature scales with offset-aware formulas","Celsius|°C|1|0;Fahrenheit|°F|0.5555555555555556|-17.77777777777778;Kelvin|K|1|-273.15;Rankine|°R|0.5555555555555556|-273.15",0,1],
["Time","◷","Time intervals and durations","Second|s|1;Millisecond|ms|0.001;Microsecond|µs|1e-6;Nanosecond|ns|1e-9;Minute|min|60;Hour|h|3600;Day|d|86400;Week|wk|604800;Julian year (365.25 days)|yr|31557600",5,4],
["Speed","»","Travel and motion speed","Kilometer per hour|km/h|0.2777777777777778;Meter per second|m/s|1;Mile per hour|mph|0.44704;Knot|kn|0.5144444444444445;Foot per second|ft/s|0.3048;Centimeter per second|cm/s|0.01",0,2]
]],
["Science & engineering",[
["Pressure","◴","Force per unit area","Pascal|Pa|1;Kilopascal|kPa|1000;Megapascal|MPa|1e6;Bar|bar|100000;Millibar|mbar|100;Standard atmosphere|atm|101325;Pound per square inch|psi|6894.757293168;Torr|Torr|133.32236842105263;Millimeter of mercury (conventional)|mmHg|133.322387415;Hectopascal|hPa|100",3,6],
["Energy","ϟ","Work, heat and energy","Joule|J|1;Kilojoule|kJ|1000;Megajoule|MJ|1e6;Watt-hour|Wh|3600;Kilowatt-hour|kWh|3600000;Thermochemical calorie|cal|4.184;Kilocalorie|kcal|4184;British thermal unit (IT)|BTU|1055.05585262;Electronvolt|eV|1.602176634e-19;Erg|erg|1e-7",4,1],
["Power","⚡","Energy transferred per unit time","Watt|W|1;Kilowatt|kW|1000;Megawatt|MW|1e6;Gigawatt|GW|1e9;Mechanical horsepower|hp|745.6998715822702;Metric horsepower|PS|735.49875;BTU (IT) per hour|BTU/h|0.2930710701722",1,4],
["Force","⇣","Push, pull and mechanical force","Newton|N|1;Kilonewton|kN|1000;Meganewton|MN|1e6;Dyne|dyn|1e-5;Kilogram-force|kgf|9.80665;Pound-force|lbf|4.4482216152605;Ounce-force|ozf|0.27801385095378",0,5],
["Density","▦","Mass per unit volume","Kilogram per cubic meter|kg/m³|1;Gram per cubic centimeter|g/cm³|1000;Gram per milliliter|g/mL|1000;Kilogram per liter|kg/L|1000;Gram per liter|g/L|1;Pound per cubic foot|lb/ft³|16.01846337396;Pound per cubic inch|lb/in³|27679.9047102",0,1],
["Angle","∠","Plane angles and rotations","Degree|°|0.017453292519943295;Radian|rad|1;Gradian|grad|0.015707963267948967;Revolution|rev|6.283185307179586;Arcminute|arcmin|0.0002908882086657216;Arcsecond|arcsec|0.00000484813681109536",0,1],
["Acceleration","⤴","Rate of change in velocity","Meter per second squared|m/s²|1;Centimeter per second squared|cm/s²|0.01;Foot per second squared|ft/s²|0.3048;Standard gravity|g₀|9.80665;Galileo|Gal|0.01",3,0],
["Torque","⟳","Rotational force and moments","Newton-meter|N·m|1;Newton-centimeter|N·cm|0.01;Kilonewton-meter|kN·m|1000;Pound-force foot|lbf·ft|1.3558179483314;Pound-force inch|lbf·in|0.1129848290276;Kilogram-force meter|kgf·m|9.80665",0,3],
["Flow rate","≈","Volume passing per unit time","Cubic meter per second|m³/s|1;Cubic meter per hour|m³/h|0.0002777777777777778;Liter per second|L/s|0.001;Liter per minute|L/min|0.000016666666666666667;Liter per hour|L/h|0.0000002777777777777778;US gallon per minute|gpm US|0.0000630901964;Cubic foot per minute|ft³/min|0.0004719474432",3,5]
]],
["Digital & electrical",[
["Data storage","▤","Decimal and binary digital storage","Bit|bit|0.125;Byte|B|1;Kilobyte|kB|1000;Megabyte|MB|1e6;Gigabyte|GB|1e9;Terabyte|TB|1e12;Petabyte|PB|1e15;Kibibyte|KiB|1024;Mebibyte|MiB|1048576;Gibibyte|GiB|1073741824;Tebibyte|TiB|1099511627776;Pebibyte|PiB|1125899906842624",4,3],
["Data transfer rate","⇆","Digital information per second","Bit per second|bit/s|1;Kilobit per second|kbit/s|1000;Megabit per second|Mbit/s|1e6;Gigabit per second|Gbit/s|1e9;Byte per second|B/s|8;Kilobyte per second|kB/s|8000;Megabyte per second|MB/s|8e6;Gigabyte per second|GB/s|8e9;Mebibyte per second|MiB/s|8388608",2,6],
["Frequency","∿","Cycles and rotations per second","Hertz|Hz|1;Kilohertz|kHz|1000;Megahertz|MHz|1e6;Gigahertz|GHz|1e9;Terahertz|THz|1e12;Revolutions per minute|rpm|0.016666666666666666;Beats per minute|bpm|0.016666666666666666",2,1],
["Electric current","A","Flow of electric charge","Ampere|A|1;Milliampere|mA|0.001;Microampere|µA|1e-6;Nanoampere|nA|1e-9;Kiloampere|kA|1000;Megaampere|MA|1e6",0,1]
]]
];
const data=groups.flatMap(([group,cats])=>cats.map(([name,icon,desc,raw,from,to])=>({group,name,icon,desc,from,to,units:raw.split(";").map(s=>{const [name,symbol,factor,offset="0"]=s.split("|");return {name,symbol,factor:factor==="custom"||factor==="biswa"?factor:Number(factor),offset:Number(offset)};})})));

