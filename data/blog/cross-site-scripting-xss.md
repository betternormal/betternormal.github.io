---
title: 'Cross Site Scripting(XSS)'
date: '2022-10-31'
tags: ['security']
draft: false
summary: 'XSS is a type of script injection - Attacker use a web applicaiton to send malicious code - Attacker send a sciprt tag through DOM and the script run …'
---

# Overview

- XSS is a type of script injection
- Attacker use a web applicaiton to send malicious code

# Types

## 1. DOM-based XSS

![dom-based](/static/assets/imgs/2022-10-31/DOM.png)

- Attacker send a sciprt tag through DOM and the script run when server response this DOM

## 2. Reflected XSS

![reflected](/static/assets/imgs/2022-10-31/reflected.png)

- Attacker's payload becomes a part of the request goes to the webserver, then it is reflected back in response include the payload from the request

## 3. Stored XSS

![stored](/static/assets/imgs/2022-10-31/stored.png)

- Attacker inject malicious script in vulnerable web application's database. and the script run when user load data
