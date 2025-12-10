<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    
    <xsl:template match="/">
        <html>
            <head>
                <title>Salongi Broneeringud</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        margin: 20px;
                        background: #f5f5f5;
                    }
                    h1 {
                        color: #333;
                        text-align: center;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        background: white;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                        margin: 20px 0;
                    }
                    th {
                        background: linear-gradient(135deg, #42a5f5 0%, #1e88e5 100%);
                        color: white;
                        padding: 12px;
                        text-align: left;
                        font-weight: 600;
                    }
                    td {
                        padding: 10px 12px;
                        border-bottom: 1px solid #e0e0e0;
                    }
                    tr:hover {
                        background: #f5f5f5;
                    }
                    .makstud-jah {
                        color: #4caf50;
                        font-weight: 600;
                    }
                    .makstud-ei {
                        color: #f44336;
                        font-weight: 600;
                    }
                    .staatus {
                        padding: 4px 12px;
                        border-radius: 12px;
                        font-size: 0.9em;
                        font-weight: 600;
                    }
                    .staatus-kinnitatud {
                        background: #e8f5e9;
                        color: #2e7d32;
                    }
                    .staatus-ootel {
                        background: #fff3e0;
                        color: #f57c00;
                    }
                </style>
            </head>
            <body>
                <h1>💇‍♀️ Salongi Broneeringud</h1>
                
                <table>
                    <tr>
                        <th>ID</th>
                        <th>Kliendi Nimi</th>
                        <th>Telefon</th>
                        <th>Teenus</th>
                        <th>Kuupäev</th>
                        <th>Kellaaeg</th>
                        <th>Staatus</th>
                        <th>Makstud</th>
                    </tr>
                    
                    <xsl:for-each select="salongiTeenused/broneeringud/broneering">
                        <tr>
                            <td><xsl:value-of select="@id"/></td>
                            <td><xsl:value-of select="klient/nimi"/></td>
                            <td><xsl:value-of select="klient/telefon"/></td>
                            <td>
                                <xsl:variable name="teenus_id" select="teenus_id"/>
                                <xsl:value-of select="/salongiTeenused/teenused/teenus[@id=$teenus_id]/nimi"/>
                            </td>
                            <td><xsl:value-of select="kuupäev"/></td>
                            <td><xsl:value-of select="algusaeg"/> - <xsl:value-of select="lõppaeg"/></td>
                            <td>
                                <span>
                                    <xsl:attribute name="class">
                                        staatus staatus-<xsl:value-of select="staatus"/>
                                    </xsl:attribute>
                                    <xsl:value-of select="staatus"/>
                                </span>
                            </td>
                            <td>
                                <span>
                                    <xsl:attribute name="class">
                                        makstud-<xsl:value-of select="makstud"/>
                                    </xsl:attribute>
                                    <xsl:choose>
                                        <xsl:when test="makstud='jah'">✓ Jah</xsl:when>
                                        <xsl:otherwise>✗ Ei</xsl:otherwise>
                                    </xsl:choose>
                                </span>
                            </td>
                        </tr>
                    </xsl:for-each>
                </table>
                
                <h1>📋 Teenused</h1>
                
                <table>
                    <tr>
                        <th>ID</th>
                        <th>Nimi</th>
                        <th>Kategooria</th>
                        <th>Kestus</th>
                        <th>Hind</th>
                        <th>Töötaja</th>
                    </tr>
                    
                    <xsl:for-each select="salongiTeenused/teenused/teenus">
                        <tr>
                            <td><xsl:value-of select="@id"/></td>
                            <td><xsl:value-of select="nimi"/></td>
                            <td><xsl:value-of select="@kategooria"/></td>
                            <td><xsl:value-of select="kestus"/> min</td>
                            <td><xsl:value-of select="hind"/> €</td>
                            <td><xsl:value-of select="töötaja"/></td>
                        </tr>
                    </xsl:for-each>
                </table>
            </body>
        </html>
    </xsl:template>
    
</xsl:stylesheet>
