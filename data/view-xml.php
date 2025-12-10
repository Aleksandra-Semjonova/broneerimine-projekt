<?php
/**
 * XML to HTML transformation using XSLT
 * Ülesanne 1: Kuvada andmed HTML tabelina XSLT ja PHP failis
 */

// Load XML file
$xmlDoc = new DOMDocument();
$xmlDoc->load('teenused.xml');

// Load XSL file
$xslDoc = new DOMDocument();
$xslDoc->load('teenused.xsl');

// Configure the transformer
$proc = new XSLTProcessor();
$proc->importStyleSheet($xslDoc);

// Transform XML to HTML
echo $proc->transformToXML($xmlDoc);
?>
