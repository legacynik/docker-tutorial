
import { Chapter } from '../types';

export const courseData: Chapter[] = [
  {
    id: 'intro',
    title: 'Introduzione',
    icon: 'Box',
    sections: [
      {
        id: 'intro-storia',
        title: 'Un po\' di storia',
        content: [
          { type: 'paragraph', text: 'Benvenuti in questa sezione introduttiva. Parleremo dei container, o meglio, inizieremo a introdurre il concetto di container. Ma prima, un po\' di storia.' },
          { type: 'paragraph', text: 'Inizialmente, ogni applicazione veniva eseguita su un unico server fisico. È facile immaginare l\'enorme spreco di risorse. Immaginiamo questo unico server fisico dove all\'interno girava un\'applicazione: così erano le infrastrutture alcuni anni fa.' },
          { type: 'diagram', name: 'EvolutionDiagram', caption: 'Evoluzione da server fisici a container.' },
          { type: 'paragraph', text: 'Successivamente, ci siamo orientati verso la <strong>virtualizzazione</strong>, che ha reso le cose sicuramente migliori, ma con un problema. La virtualizzazione ha permesso che, a partire da un unico server fisico, potessero girare più applicazioni al suo interno. Abbiamo quindi ottimizzato le infrastrutture.' },
          { type: 'paragraph', text: 'Tuttavia, il problema è che ogni macchina virtuale (VM) necessita del proprio sistema operativo. E come ben sappiamo, ogni sistema operativo consuma risorse in termini di CPU, RAM, spazio disco, oltre ad eventuali costi di licenza e aggiornamento. La virtualizzazione ha migliorato la gestione, ma siamo rimasti limitati.' },
        ],
      },
      {
        id: 'intro-cosa-sono',
        title: 'Cosa sono i Container?',
        content: [
          { type: 'paragraph', text: 'E quindi, introduciamo il concetto di <strong>container</strong>. Il container ci offre la possibilità di "pacchettizzare" un\'applicazione e renderla trasportabile e disponibile per altri sistemi. Questo è un termine importante che aiuta a rendere l\'idea.' },
          { type: 'quote', text: 'Ci stiamo orientando verso il protagonista dell\'applicazione e non più del sistema stesso, come nel caso della virtualizzazione.' },
          { type: 'paragraph', text: 'Una delle differenze principali rispetto alla virtualizzazione è che i container, all\'interno dello stesso host, <strong>condividono lo stesso sistema operativo</strong>. Non abbiamo più la necessità di avere [Sistema Operativo + Applicazione] per ogni istanza.' },
          { type: 'paragraph', text: 'Abbiamo un unico host fisico, un unico sistema operativo, al cui interno possono eseguirsi più container. Queste applicazioni sono pacchettizzate sotto forma di container.' },
          { type: 'heading', level: 3, text: 'Isolamento e Sicurezza' },
          { type: 'paragraph', text: 'Un container è un <strong>ambiente isolato</strong>. È proprio l\'isolamento e la sicurezza che ne derivano che ci permettono di eseguire più container simultaneamente all\'interno di un host. È come se l\'applicazione girasse all\'interno di una scatola chiusa che, sotto certe condizioni, può comunicare con l\'esterno.' },
          { type: 'paragraph', text: 'I container sono leggeri in quanto non necessitano della presenza di un hypervisor come nel caso delle macchine virtuali. Si eseguono direttamente all\'interno del <strong>kernel</strong> della macchina host.' },
        ],
      },
      {
        id: 'intro-vs-vm',
        title: 'Container vs. Macchine Virtuali',
        content: [
          { type: 'paragraph', text: 'Cerchiamo di capire bene la differenza, perché è fondamentale. Se capiamo questo, abbiamo già fatto metà del lavoro.' },
          { type: 'diagram', name: 'VmVsContainerDiagram', caption: 'Confronto architetturale tra Container e Macchine Virtuali.' },
          { type: 'list', items: [
              '<strong>Macchine Virtuali</strong>: Richiedono un\'infrastruttura, un host fisico, un hypervisor, e per ogni applicazione, un sistema operativo guest completo.',
              '<strong>Container</strong>: Togliamo praticamente uno strato. Abbiamo la macchina host con il suo kernel, e i container si eseguono direttamente all\'interno di questo kernel, condividendolo.'
            ]
          },
          { type: 'paragraph', text: 'Possiamo immaginare i container come delle piccole entità al cui interno viene eseguita un\'applicazione in maniera autonoma, contenente tutti i componenti essenziali per eseguirsi correttamente.' },
          { type: 'quote', text: 'Solitamente a ogni container corrisponde un servizio o un\'applicazione in esecuzione. Questo va a favore della trasportabilità, uno dei maggiori punti di forza di questa tecnologia.' },
        ],
      },
      {
        id: 'intro-docker',
        title: 'Introduzione a Docker',
        content: [
          { type: 'paragraph', text: 'E qui introduciamo <strong>Docker</strong>, l\'engine che utilizzeremo per la gestione dei container. Docker non ha inventato i container, ma li ha resi accessibili a tutti su larga scala.' },
          { type: 'paragraph', text: 'Docker risolve un problema fondamentale: la necessità di avere ambienti di sviluppo identici per ogni singolo componente applicativo, ricollegandosi al concetto di portabilità.' },
          { type: 'heading', level: 3, text: 'Build, Ship, Run' },
          { type: 'paragraph', text: 'I punti di forza di Docker si possono riassumere nel mantra "Build, Ship, Run".' },
          { type: 'diagram', name: 'BuildShipRunDiagram' },
          { type: 'list', items: [
              '<strong>Build</strong>: Costruire il proprio container a partire da un\'immagine.',
              '<strong>Ship</strong>: Spedire, spostare il container. Ribadisce il concetto di portabilità.',
              '<strong>Run</strong>: Eseguire il container su un\'altra infrastruttura senza problemi.'
            ]
          },
        ],
      },
      {
        id: 'intro-engine',
        title: 'Il Docker Engine',
        content: [
          { type: 'paragraph', text: 'Come in VMware abbiamo ESXi, in Docker abbiamo il <strong>Docker Engine</strong> che ci permette di eseguire i container. È il componente principale di Docker, una sorta di orchestratore dei container.' },
          { type: 'diagram', name: 'DockerEngineArchDiagram', caption: 'I componenti principali dell\'ecosistema Docker.' },
          { type: 'paragraph', text: 'Il Docker Engine è strutturato secondo una logica modulare basata sullo standard fornito dall\'OCI (Open Container Initiative), un\'organizzazione che ha il compito di standardizzare l\'infrastruttura dei container.' },
          { type: 'heading', level: 3, text: 'Componenti Principali' },
          { type: 'list', items: [
              'Docker Client',
              'Docker Daemon (dockerd)',
              'containerd',
              'runc'
            ]
          },
          { type: 'paragraph', text: 'La maggior parte del progetto è scritto in Go (golang), il linguaggio sviluppato da Google.' },
        ],
      },
      {
        id: 'intro-concetti-base',
        title: 'Concetti di Base',
        content: [
          { type: 'heading', level: 3, text: 'Immagini (Images)' },
          { type: 'paragraph', text: 'Possiamo visualizzare le immagini Docker come delle entità contenenti il file system del sistema operativo e una certa applicazione. Per fare un paragone, pensiamo a un template di una Virtual Machine o a una classe Java. È qualcosa di statico, fermo, da cui partire.' },
          { type: 'heading', level: 3, text: 'Container' },
          { type: 'paragraph', text: 'Un container è un\'istanza in esecuzione di una certa immagine. Non esisterebbe un container se non ci fosse prima l\'immagine da cui derivarlo. A partire da una singola immagine, possiamo avviare più container.' },
          { type: 'heading', level: 3, text: 'Dockerfile' },
          { type: 'paragraph', text: 'Il Dockerfile è il file che descrive l\'applicazione e fornisce a Docker le istruzioni su come l\'applicazione deve essere definita all\'interno dell\'immagine. È lo strumento tramite il quale possiamo creare le nostre immagini.' },
        ],
      },
    ],
  },
  {
    id: 'primi-passi',
    title: 'Primi Passi',
    icon: 'PlayCircle',
    sections: [
      {
        id: 'primi-passi-interazione',
        title: 'Interazione dei Componenti',
        content: [
          { type: 'paragraph', text: 'Vediamo come interagiscono i componenti del Docker Engine.' },
          { type: 'diagram', name: 'DockerEngineInteractionDiagram' },
          { type: 'list', items: [
              '<strong>Passo 1</strong>: Dalla Docker CLI si esegue il comando di start del container. Il client converte le istruzioni per il Docker Daemon.',
              '<strong>Passo 2</strong>: Il Docker Daemon riceve i comandi.',
              '<strong>Passo 3</strong>: Viene chiamato il componente `containerd`.',
              '<strong>Passo 4</strong>: `containerd` non crea direttamente il container, ma utilizza il componente `runc`.',
              '<strong>Passo 5</strong>: `runc` si interfaccia con il kernel del sistema operativo e crea effettivamente il container.'
            ]
          },
        ],
      },
      {
        id: 'primi-passi-comandi-base',
        title: 'Comandi di Verifica',
        content: [
          { type: 'paragraph', text: 'A installazione completata, possiamo lanciare alcuni comandi per verificare che tutto funzioni.' },
          { type: 'code', code: 'docker version', language: 'bash' },
          { type: 'paragraph', text: 'Questo comando ci restituirà la versione del Client e dell\'Engine (Server), un chiaro indicatore che l\'installazione è andata a buon fine.' },
          { type: 'code', code: 'service docker status', language: 'bash' },
          { type: 'paragraph', text: 'Su Linux, questo comando ci permette di verificare lo stato del servizio Docker.' },
        ],
      },
      {
        id: 'primi-passi-simulatori',
        title: 'Simulatori Web',
        content: [
          { type: 'paragraph', text: 'È possibile utilizzare dei simulatori direttamente dal web per esercitarsi, senza bisogno di un\'installazione locale.' },
          { type: 'heading', level: 3, text: 'Play with Docker' },
          { type: 'paragraph', text: 'Offre una console interattiva su cui poterci esercitare con i comandi. È necessario un account Docker Hub per il login.' },
          { type: 'image_placeholder', src: 'https://raw.githubusercontent.com/docker/labs/master/beginner/images/pwd-add-new-instance.png', alt: 'Screenshot di Play with Docker' },
          { type: 'heading', level: 3, text: 'Katacoda' },
          { type: 'paragraph', text: 'Un servizio di e-learning interattivo che permette di avere una console e svolgere degli esercizi guidati. È stato acquisito da O\'Reilly e alcune funzionalità potrebbero essere cambiate, ma il concetto rimane.' },
          { type: 'image_placeholder', src: 'https://www.katacoda.com/learn/katacoda-logo-black.png', alt: 'Logo di Katacoda' },
        ],
      },
    ],
  },
  {
    id: 'installazione',
    title: 'Installazione',
    icon: 'Download',
    sections: [
      {
        id: 'installazione-tipologie',
        title: 'Tipologie di Container',
        content: [
          { type: 'paragraph', text: 'Attualmente abbiamo due tipologie di container Docker:' },
          { type: 'list', items: [
              '<strong>Container Linux</strong>: si eseguono solo su sistemi Linux.',
              '<strong>Container Windows</strong>: si eseguono su sistemi Windows (Windows 10 o Windows Server 2016+).'
            ]
          },
          { type: 'paragraph', text: 'In generale, un container Linux si può eseguire solo su macchina Linux e un container Windows solo su macchina Windows. Questo perché i container condividono il kernel del sistema operativo host.' },
          { type: 'quote', text: 'Tuttavia, è possibile eseguire container Linux su Windows o Mac usando Docker Desktop, che a sua volta installa una piccola macchina virtuale Linux molto leggera (basata su WSL 2 su Windows) per emulare il kernel Linux.' },
        ],
      },
      {
        id: 'installazione-windows',
        title: 'Installazione su Windows',
        content: [
          { type: 'paragraph', text: 'L\'installazione su Windows si può dividere in due scenari principali.' },
          { type: 'heading', level: 3, text: 'Windows Server 2016+' },
          { type: 'paragraph', text: 'Permette di eseguire container <strong>nativi Windows</strong>. L\'installazione avviene tramite comandi PowerShell.' },
          { type: 'code', code: `Install-Module -Name DockerMsftProvider -Repository PSGallery -Force\nInstall-Package -Name docker -ProviderName DockerMsftProvider`, language: 'powershell' },
          { type: 'heading', level: 3, text: 'Windows 10/11' },
          { type: 'paragraph', text: 'Tramite <strong>Docker Desktop</strong>, ci permetterà di eseguire container Linux (default) ma anche di passare alla modalità per container nativi Windows.' },
          { type: 'paragraph', text: 'I prerequisiti includono una versione di Windows 10/11 a 64 bit (Pro, Enterprise o Education), la funzionalità Hyper-V e WSL 2 abilitate, e la virtualizzazione abilitata nel BIOS.' },
          { type: 'quote', text: 'Di default, dopo l\'installazione, verranno eseguiti container Linux. È possibile cambiare modalità cliccando sull\'icona di Docker nella tray e selezionando "Switch to Windows containers".' },
        ],
      },
      {
        id: 'installazione-linux',
        title: 'Installazione su Linux (Ubuntu)',
        content: [
          { type: 'paragraph', text: 'Esistono tre modalità di installazione su distribuzioni come Ubuntu:' },
          { type: 'list', items: [
              'Installazione utilizzando il <strong>repository</strong> (metodo consigliato).',
              'Installazione tramite <strong>pacchetto .deb</strong>.',
              'Installazione tramite <strong>script</strong> (convenience script).'
            ]
          },
          { type: 'heading', level: 3, text: 'Installazione tramite Repository (comandi principali)' },
          { type: 'code', code: `# 1. Update apt and install prerequisites\nsudo apt-get update\nsudo apt-get install ca-certificates curl gnupg\n\n# 2. Add Docker’s official GPG key\nsudo install -m 0755 -d /etc/apt/keyrings\ncurl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg\nsudo chmod a+r /etc/apt/keyrings/docker.gpg\n\n# 3. Set up the repository\necho \\\n  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \\\n  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \\\n  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null\n\n# 4. Install Docker Engine\nsudo apt-get update\nsudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`, language: 'bash' },
          { type: 'paragraph', text: 'Dopo l\'installazione, è consigliabile eseguire i passi di post-installazione, come gestire Docker come utente non-root.' },
          { type: 'code', code: `sudo groupadd docker\nsudo usermod -aG docker $USER`, language: 'bash' },
          { type: 'paragraph', text: 'Dopo aver eseguito questi comandi, è necessario effettuare il logout e il login per applicare le modifiche.' },
        ],
      },
    ],
  },
  {
    id: 'immagini',
    title: 'Immagini e Registries',
    icon: 'Layers',
    sections: [
      {
        id: 'immagini-concetto',
        title: 'Il Concetto di Immagine',
        content: [
          { type: 'paragraph', text: 'Possiamo identificare le immagini come dei <strong>template</strong> o dei modelli da cui poter successivamente eseguire uno o più container. Sono entità <strong>Build-Time</strong>, ovvero statiche e immobili.' },
          { type: 'quote', text: 'Un\'immagine sarà sempre un elemento statico da cui poter derivare molteplici istanze (i container), che sono invece entità <strong>Run-Time</strong>.' },
          { type: 'paragraph', text: 'È fondamentale non confondere il concetto di immagine con quello di container. Si crea una dipendenza: un container in esecuzione dipende dall\'immagine da cui è derivato. Non è possibile eliminare un\'immagine finché è in uso da un container.' },
        ],
      },
      {
        id: 'immagini-layers',
        title: 'Strati (Layers)',
        content: [
          { type: 'paragraph', text: 'Un\'immagine è composta da più <strong>strati (layers)</strong> sovrapposti. Questi strati sono in modalità <strong>sola lettura (read-only)</strong>. Sarà compito del Docker Engine unificare questi strati e considerarli come una singola entità.' },
          { type: 'diagram', name: 'ImageLayersDiagram', caption: 'Un\'immagine è una composizione di più strati.' },
          { type: 'paragraph', text: 'Ogni modifica effettuata all\'immagine (ad esempio, tramite i comandi in un Dockerfile) incrementa il numero di strati. Ogni strato contribuisce a rendere l\'immagine completa e utilizzabile.' },
          { type: 'paragraph', text: 'Possiamo osservare questi strati quando scarichiamo un\'immagine con `docker pull`.' },
          { type: 'code', code: `$ docker pull redis\nUsing default tag: latest\nlatest: Pulling from library/redis\n... : Pull complete\n... : Pull complete\n... : Pull complete\nDigest: sha256:...\nStatus: Downloaded newer image for redis:latest`, language: 'bash' },
        ],
      },
      {
        id: 'immagini-registries',
        title: 'Registries e Docker Hub',
        content: [
          { type: 'paragraph', text: 'Le immagini possono essere scaricate da un <strong>registro (registry)</strong>, dove sono archiviate. Il registro più conosciuto è il <strong>Docker Hub</strong>, ma ne esistono molti altri, anche privati (on-premises).' },
          { type: 'diagram', name: 'RegistryDiagram', caption: 'Un registro contiene repository, che a loro volta contengono immagini.' },
          { type: 'paragraph', text: 'Un registro contiene uno o più <strong>repository</strong>. Un repository contiene una o più versioni di un\'immagine, identificate da <strong>tag</strong>.' },
          { type: 'paragraph', text: 'Sul Docker Hub esiste una distinzione tra repository <strong>ufficiali</strong> (curati e verificati) e non ufficiali. È sempre meglio preferire le immagini ufficiali in quanto qualitativamente migliori, più aggiornate e sicure.' },
        ],
      },
      {
        id: 'immagini-comandi',
        title: 'Gestione delle Immagini',
        content: [
          { type: 'heading', level: 3, text: 'Visualizzare le immagini' },
          { type: 'code', code: 'docker image ls\n# oppure la forma contratta\ndocker images', language: 'bash' },
          { type: 'heading', level: 3, text: 'Scaricare un\'immagine (Pull)' },
          { type: 'paragraph', text: 'L\'operazione di `pull` effettua il download dell\'immagine da un registro sul nostro host locale.' },
          { type: 'code', code: '# Scarica l\'ultima versione (tag "latest")\ndocker pull ubuntu\n\n# Scarica una versione specifica\ndocker pull redis:5.0', language: 'bash' },
          { type: 'quote', text: 'Se non si specifica un tag, Docker utilizza di default il tag `latest`.' },
          { type: 'heading', level: 3, text: 'Rimuovere un\'immagine' },
          { type: 'code', code: 'docker image rm <image_id_o_nome>\n# oppure la forma contratta\ndocker rmi <image_id_o_nome>', language: 'bash' },
          { type: 'heading', level: 3, text: 'Ispezionare un\'immagine' },
          { type: 'paragraph', text: 'Fornisce informazioni dettagliate in formato JSON su un\'immagine, inclusi i suoi strati.' },
          { type: 'code', code: 'docker image inspect <image_id_o_nome>', language: 'bash' },
          { type: 'heading', level: 3, text: 'Cercare un\'immagine' },
          { type: 'paragraph', text: 'Cerca immagini sul Docker Hub.' },
          { type: 'code', code: 'docker search nginx', language: 'bash' },
        ],
      },
    ],
  },
  {
    id: 'container',
    title: 'Gestione dei Container',
    icon: 'Container',
    sections: [
      {
        id: 'container-avvio',
        title: 'Avviare un Container',
        content: [
          { type: 'paragraph', text: 'La definizione più semplice di container è: <strong>un\'istanza in esecuzione derivata da un\'immagine</strong>. Il comando per avviarlo è `docker run`.' },
          { type: 'code', code: 'docker run hello-world', language: 'bash' },
          { type: 'paragraph', text: 'Se l\'immagine `hello-world` non è presente localmente, `docker run` la scaricherà automaticamente prima di eseguire il container.' },
          { type: 'quote', text: 'Un container resta in esecuzione finché l\'applicazione o il servizio al suo interno è attivo. Il container `hello-world` termina subito dopo aver stampato il suo messaggio.' },
        ],
      },
      {
        id: 'container-interazione',
        title: 'Interagire con i Container',
        content: [
          { type: 'paragraph', text: 'Spesso vogliamo interagire con il container, ad esempio per avere una shell al suo interno. Per questo usiamo i flag `-i` (interattivo) e `-t` (pseudo-TTY).' },
          { type: 'code', code: '# Avvia un container Ubuntu e apre una shell bash\ndocker run -it ubuntu bash', language: 'bash' },
          { type: 'paragraph', text: 'Una volta dentro, per uscire senza terminare il container, si usa la combinazione di tasti `Ctrl+P` seguita da `Ctrl+Q`.' },
          { type: 'paragraph', text: 'Per rientrare in un container in esecuzione, si possono usare i comandi `attach` o `exec`.' },
          { type: 'code', code: '# Rientra in un container in esecuzione\ndocker attach <container_id>\n\n# Esegue un nuovo comando (es. una nuova shell) in un container in esecuzione\ndocker exec -it <container_id> bash', language: 'bash' },
        ],
      },
      {
        id: 'container-ciclo-vita',
        title: 'Ciclo di Vita',
        content: [
          { type: 'heading', level: 3, text: 'Visualizzare i container' },
          { type: 'code', code: '# Visualizza i container in esecuzione\ndocker ps\n\n# Visualizza tutti i container (anche quelli stoppati)\ndocker ps -a', language: 'bash' },
          { type: 'heading', level: 3, text: 'Stop, Start e Rimozione' },
          { type: 'code', code: '# Stoppa un container\ndocker stop <container_id>\n\n# Avvia un container stoppato\ndocker start <container_id>\n\n# Rimuove un container (deve essere stoppato prima)\ndocker rm <container_id>\n\n# Rimuove tutti i container stoppati\ndocker container prune', language: 'bash' },
          { type: 'heading', level: 3, text: 'Esecuzione in Background' },
          { type: 'paragraph', text: 'Per avviare un container in background (detached mode), si usa il flag `-d`.' },
          { type: 'code', code: 'docker run -d -it ubuntu bash', language: 'bash' },
        ],
      },
      {
        id: 'container-monitoraggio',
        title: 'Monitoraggio',
        content: [
          { type: 'heading', level: 3, text: 'Log' },
          { type: 'paragraph', text: 'Per visualizzare i log di un container:' },
          { type: 'code', code: 'docker logs <container_id>', language: 'bash' },
          { type: 'heading', level: 3, text: 'Processi e Statistiche' },
          { type: 'code', code: '# Visualizza i processi in esecuzione dentro un container\ndocker top <container_id>\n\n# Mostra statistiche di utilizzo in tempo reale (CPU, RAM, etc.)\ndocker stats <container_id>', language: 'bash' },
        ],
      },
      {
        id: 'container-policy',
        title: 'Restart Policies',
        content: [
          { type: 'paragraph', text: 'Le policy di restart specificano il comportamento di un container in caso di uscita. Si impostano con il flag `--restart`.' },
          { type: 'list', items: [
              '<code>no</code> (default): Non riavviare il container.',
              '<code>on-failure[:N]</code>: Riavvia il container solo se esce con un codice di errore non-zero, fino a N tentativi.',
              '<code>always</code>: Riavvia sempre il container, a meno che non sia stato stoppato manualmente.',
              '<code>unless-stopped</code>: Simile a `always`, ma non riavvia il container se è stato stoppato manualmente, anche dopo un riavvio del demone Docker.'
            ]
          },
          { type: 'code', code: '# Avvia un container che si riavvierà sempre\ndocker run -d --restart always redis', language: 'bash' },
        ],
      },
      {
        id: 'container-webserver',
        title: 'Esercizio: Web Server',
        content: [
          { type: 'paragraph', text: 'Eseguiamo un container Nginx, un popolare web server. Per accedervi dall\'esterno, dobbiamo mappare una porta del nostro host a una porta del container.' },
          { type: 'heading', level: 3, text: 'Port Mapping' },
          { type: 'paragraph', text: 'Si usa il flag `-p` o `--publish`. La sintassi è `-p [PORTA_HOST]:[PORTA_CONTAINER]`.' },
          { type: 'code', code: '# Avvia Nginx e mappa la porta 8080 del nostro PC alla porta 80 del container\ndocker run -d -p 8080:80 nginx', language: 'bash' },
          { type: 'paragraph', text: 'Dopo aver eseguito questo comando, possiamo aprire un browser e visitare `http://localhost:8080` per vedere la pagina di benvenuto di Nginx.' },
          { type: 'quote', text: 'Il port mapping è un argomento fondamentale del networking in Docker, che permette ai container di comunicare con il mondo esterno.' },
        ],
      },
    ],
  },
  {
    id: 'guida-pratica',
    title: 'Guida Pratica: Knowledge Graphs',
    icon: 'Wrench',
    sections: [
      {
        id: 'guida-pratica-overview',
        title: 'Overview e Prerequisiti',
        content: [
          { type: 'paragraph', text: 'Questa guida pratica ti accompagna nell\'integrazione dei knowledge graph nel tuo template N8N Retrieval Augmented Generation (RAG), utilizzando <strong>Graffiti MCP Server</strong> e <strong>Neo4j</strong>, tutti self-hosted, con raccomandazioni per il deployment su Digital Ocean, Docker e considerazioni sulla sicurezza.' },
          { type: 'heading', level: 3, text: '⚠️ Prerequisiti' },
          { type: 'list', items: [
              '🐧 Conoscenza base del terminale Linux e di Docker',
              '🔐 Una <strong>API Key di OpenAI</strong> (o un provider LLM alternativo)',
              '🖥️ Un <strong>droplet Digital Ocean</strong> (o una VM cloud simile) con un\'istanza <strong>N8N</strong> self-hosted in esecuzione',
              '🐋 Docker e Docker Compose installati sul tuo server',
              '🚦 Accesso `sudo` (root) per modifiche al firewall e al sistema',
              '📂 Accesso alla console di Digital Ocean (o al gestore del tuo cloud/vps)',
              'Opzionale: Familiarità con i nodi N8N, i Community Nodes e i workflow RAG in generale'
            ]
          },
        ],
      },
      {
        id: 'guida-pratica-architettura',
        title: 'Architettura del Sistema',
        content: [
          { type: 'paragraph', text: 'Questo setup eseguirà: N8N (il tuo motore di workflow, self-hosted), Neo4j (database a grafo per le relazioni) e il server Graffiti MCP (che estrae entità/relazioni usando LLM ed espone delle API). Tutti i componenti sono dockerizzati e risiedono sulla stessa VM cloud.' },
          { type: 'diagram', name: 'KnowledgeGraphArchDiagram' },
          { type: 'quote', text: '<strong>Nota:</strong> La versione N8N Cloud NON è supportata; è necessario utilizzare la versione self-hosted.' },
        ],
      },
      {
        id: 'guida-pratica-setup',
        title: 'Setup di Graffiti MCP e Neo4j',
        content: [
          { type: 'paragraph', text: 'Per prima cosa, clona il repository di Graffiti MCP sul tuo server.' },
          { type: 'code', code: 'git clone https://github.com/graffiti-ai/graffiti.git\ncd graffiti/mcp_server', language: 'bash' },
          { type: 'paragraph', text: 'A questo punto, la directory contiene i file del server MCP di Graffiti, pronti per la configurazione.' },
        ],
      },
      {
        id: 'guida-pratica-env',
        title: 'Configurazione Variabili d\'Ambiente',
        content: [
          { type: 'paragraph', text: 'Copia il file di ambiente di esempio e modificalo per impostare la tua API key di OpenAI e la configurazione del database.' },
          { type: 'code', code: 'cp .env.example .env\nnano .env', language: 'bash' },
          { type: 'paragraph', text: 'Imposta queste variabili importanti:' },
          { type: 'list', items: [
              '<code>OPENAI_API_KEY=[your_openai_api_key]</code>',
              '<code>NEO4J_URL=neo4j://neo4j</code> (cambia da `localhost` a `neo4j` quando usi Docker Compose, che fa riferimento al nome del servizio)'
            ]
          },
          { type: 'quote', text: 'Come salvare in nano: Premi `Ctrl+X`, poi `Y`, e infine `Enter`.' },
          { type: 'paragraph', text: 'Qui puoi anche cambiare la password di Neo4j o il nome del modello, se lo desideri.' },
        ],
      },
      {
        id: 'guida-pratica-avvio',
        title: 'Avvio dei Servizi con Docker Compose',
        content: [
          { type: 'paragraph', text: 'Avvia i servizi Graffiti MCP e Neo4j usando Docker Compose. Il flag `-d` esegue i container in background.' },
          { type: 'code', code: 'sudo docker compose up -d', language: 'bash' },
          { type: 'paragraph', text: 'I container per Graffiti MCP e Neo4j inizieranno a girare in modalità detached.' },
        ],
      },
      {
        id: 'guida-pratica-verifica-servizi',
        title: 'Verifica dei Servizi',
        content: [
          { type: 'paragraph', text: 'Visualizza i log per assicurarti che il server MCP sia partito senza errori.' },
          { type: 'code', code: 'sudo docker logs graffiti-mcp-server', language: 'bash' },
          { type: 'paragraph', text: 'Dovresti vedere una riga simile a: <code>INFO:     Uvicorn running on http://0.0.0.0:8000</code>' },
          { type: 'paragraph', text: 'Per vedere tutti i container in esecuzione:' },
          { type: 'code', code: 'sudo docker ps -a', language: 'bash' },
          { type: 'paragraph', text: 'Assicurati che nessun container sia in stato `error`, `exited` o `restarting`.' },
          { type: 'quote', text: 'La porta di default è la `8000`, ma può essere cambiata modificando `docker-compose.yml`. Ad esempio, usa `8030` se la porta `8000` è già in uso.' },
        ],
      },
      {
        id: 'guida-pratica-connettivita',
        title: 'Connettività N8N a Graffiti MCP',
        content: [
          { type: 'paragraph', text: 'Modifica il file `docker-compose.yml` di N8N per aggiungere un "extra host", in modo che N8N possa raggiungere il server MCP in esecuzione sull\'host.' },
          { type: 'paragraph', text: 'Aggiungi quanto segue nella definizione del servizio N8N:' },
          { type: 'code', code: 'extra_hosts:\n  - "host.docker.internal:host-gateway"', language: 'yaml' },
          { type: 'paragraph', text: 'Riavvia N8N per applicare le modifiche:' },
          { type: 'code', code: 'sudo docker compose up -d', language: 'bash' },
          { type: 'quote', text: '<strong>Attenzione:</strong> Usa sempre `host.docker.internal` per permettere la comunicazione intra-host tra i container.' },
        ],
      },
      {
        id: 'guida-pratica-firewall',
        title: 'Configurazione del Firewall',
        content: [
          { type: 'paragraph', text: 'Per sicurezza, permetteremo la connessione alla porta del MCP solo dal container di N8N.' },
          { type: 'list', items: [
              '<strong>1. Ottieni il nome del container N8N:</strong> <code>sudo docker ps</code>',
              '<strong>2. Accedi alla shell del container:</strong> <code>sudo docker exec -it [n8n-container-name] /bin/sh</code>',
              '<strong>3. All\'interno del container, ottieni l\'IP del gateway:</strong> <code>ip route | grep default</code> (copia l\'IP, es. `172.18.0.1`). Poi esci con `exit`.',
              '<strong>4. Sul tuo host, consenti solo a questo IP di accedere alla porta del MCP:</strong> <code>sudo ufw allow from [gateway_ip] to any port [MCP_port]</code>. Esempio: <code>sudo ufw allow from 172.18.0.1 to any port 8030</code>',
              '<strong>5. Ricarica il firewall:</strong> <code>sudo ufw reload</code>'
            ]
          },
          { type: 'quote', text: '<strong>ATTENZIONE:</strong> NON aprire semplicemente la porta a tutti. Questo approccio limita l\'accesso solo al container N8N, mantenendo sicuro il tuo server MCP.' },
        ],
      },
      {
        id: 'guida-pratica-nodo-n8n',
        title: 'Installazione del Nodo in N8N',
        content: [
          { type: 'paragraph', text: 'Nella UI di N8N:' },
          { type: 'list', items: [
              'Vai su `Settings` > `Community Nodes`.',
              'Cerca e installa: `n8n-nodes-mc`.',
              'Aggiungi un nuovo nodo "MCP Client" al tuo workflow.'
            ]
          },
          { type: 'heading', level: 3, text: 'Testa la connessione' },
          { type: 'paragraph', text: 'Imposta un\'operazione "List available tools" per verificare la connessione. Configura:' },
          { type: 'list', items: [
              '<strong>Protocol:</strong> `Server Sent Events`',
              '<strong>Host:</strong> `http://host.docker.internal:[MCP_port]/sse` (es: `http://host.docker.internal:8030/sse`)'
            ]
          },
          { type: 'paragraph', text: 'Esegui il nodo. Se la connessione ha successo, vedrai i tool di Graffiti MCP (es. `add_memory`, `search_memory_nodes`).' },
        ],
      },
      {
        id: 'guida-pratica-integrazione',
        title: 'Integrazione nella Pipeline RAG',
        content: [
          { type: 'heading', level: 3, text: 'a) Ingestione Dati nel Knowledge Graph' },
          { type: 'paragraph', text: 'Aggiungi un nuovo nodo `MCP Client` nella tua pipeline di ingestione dati.' },
          { type: 'list', items: [
              '<strong>Operation:</strong> `execute_tool`',
              '<strong>Tool Name:</strong> `add_memory`',
              '<strong>Parameters:</strong> `episode_title` (titolo del documento), `episode_body` (testo completo da analizzare)'
            ]
          },
          { type: 'heading', level: 3, text: 'b) Query del Knowledge Graph dall\'Agente' },
          { type: 'paragraph', text: 'Aggiungi un altro nodo `MCP Client`, ma per le query.' },
          { type: 'list', items: [
              '<strong>Operation:</strong> `execute_tool`',
              '<strong>Tool Name:</strong> `search_memory_nodes`',
              '<strong>Parameters:</strong> `query` (domanda o stringa di ricerca)'
            ]
          },
        ],
      },
      {
        id: 'guida-pratica-demo',
        title: 'Demo: Inserimento e Query',
        content: [
          { type: 'heading', level: 3, text: 'Inserimento documento demo' },
          { type: 'paragraph', text: 'Aggiorna un file nella tua fonte di dati (es. Google Drive) per attivare la pipeline RAG. Il documento verrà inserito sia nel vector DB che nel knowledge graph.' },
          { type: 'heading', level: 3, text: 'Query demo' },
          { type: 'paragraph', text: 'Avvia una nuova conversazione con il tuo agente e fai una domanda su due entità correlate (es. "Parlami del Dr. Tanaka e del Dr. Chen, usando il knowledge graph"). L\'agente dovrebbe interrogare il knowledge graph e restituire informazioni accurate.' },
        ],
      },
      {
        id: 'guida-pratica-performance',
        title: 'Considerazioni sulle Performance',
        content: [
          { type: 'paragraph', text: 'I knowledge graph sono più potenti per query relazionali/referenziali (es. scoprire relazioni tra entità), ma più lenti e costosi a causa dell\'estrazione tramite LLM. Per dati semplici o volumi elevati, i database vettoriali possono essere sufficienti.' },
          { type: 'quote', text: 'Usa i knowledge graph solo quando hai bisogno della loro potenza; altrimenti, attieniti ai database vettoriali per efficienza.' },
        ],
      },
      {
        id: 'guida-pratica-verifica-finale',
        title: 'Verifica Finale',
        content: [
          { type: 'paragraph', text: 'Prima di considerare il setup completo, verifica:' },
          { type: 'list', items: [
              '<strong>Check:</strong> Tutti i container Docker (`n8n`, `graffiti-mcp-server`, `neo4j`) sono attivi e senza errori (`sudo docker ps -a`).',
              '<strong>Test:</strong> Il nodo MCP Client in N8N elenca correttamente i tool. L\'ingestione e la query funzionano come previsto.',
              '<strong>Sicurezza:</strong> Il firewall limita la porta del MCP solo all\'IP del gateway del container N8N (`sudo ufw status`).',
              '<strong>Configurazione:</strong> Gli URL dell\'applicazione (es. `http://host.docker.internal:8030/sse`) corrispondono al tuo setup Docker/rete.',
              '<strong>Integrazione:</strong> La tua pipeline RAG include nodi per il database vettoriale e per il MCP Client.'
            ]
          },
          { type: 'quote', text: '🥳 Se tutti i controlli passano: il tuo template N8N RAG è ora potenziato con la potenza dei knowledge graph!' },
        ],
      },
    ],
  },
  {
    id: 'roi-calculation',
    title: 'Guida Pratica: Calcolo del ROI',
    icon: 'TrendingUp',
    sections: [
      {
        id: 'roi-framework',
        title: 'Il Framework a 6 Passi',
        content: [
          { type: 'paragraph', text: 'In questa sezione, analizzeremo come calcolare il Ritorno sull\'Investimento (ROI) per sistemi basati su AI, come gli "Agentic Operating Systems". Utilizzeremo un framework a 6 passi, che può variare leggermente in base al caso d\'uso, ma fornisce una direzione corretta.' },
          { type: 'quote', text: 'L\'obiettivo è duplice: definire lo scope in modo più accurato per preventivi precisi e comprendere il vero valore dei sistemi che stiamo costruendo.' },
          { type: 'heading', level: 3, text: 'I 6 Passi del Framework' },
          { type: 'list', items: [
              '<strong>1. Analisi dello Stato Attuale:</strong> Capire i costi correnti.',
              '<strong>2. Analisi delle Opportunità (Agent OS):</strong> Valutare i costi e i ritorni del nuovo sistema.',
              '<strong>3. Proiezione dei Benefici:</strong> Stimare i guadagni futuri.',
              '<strong>4. Calcolo del ROI:</strong> Mettere insieme i numeri.',
              '<strong>5. Trend dei Costi e Scalabilità:</strong> Proiettare i costi nel tempo.',
              '<strong>6. Definire il Successo e Decidere:</strong> Stabilire KPI e prendere una decisione informata.'
            ]
          },
          { type: 'paragraph', text: 'Come caso di studio, useremo un esempio reale: uno studio legale di 33 persone specializzato in difesa per lesioni personali per compagnie di assicurazione. Ci concentreremo sulla funzione amministrativa degli assistenti legali.' },
        ],
      },
      {
        id: 'roi-current-state',
        title: 'Step 1: Analisi Stato Attuale',
        content: [
          { type: 'paragraph', text: 'Il primo passo è capire quali sono i costi attuali per ottenere i risultati che vogliamo automatizzare. Questo è il punto di partenza.' },
          { type: 'heading', level: 3, text: 'Costi del Personale (Labor Costs)' },
          { type: 'paragraph', text: 'Questo è il calcolo più semplice. Nel nostro caso di studio, abbiamo due ruoli coinvolti:' },
          { type: 'list', items: [
              '<strong>Assistenti Legali:</strong> 6 persone, con un costo annuo totale di circa <strong>$515.000</strong> (incluso un 30% per benefit).',
              '<strong>Paralegali:</strong> Intervengono per correggere errori o fornire supporto, spendendo 5-10 ore a settimana. Questo costo aggiuntivo è stimato in circa <strong>$30.000</strong> all\'anno.'
            ]
          },
          { type: 'quote', text: 'Costo totale del personale per la funzione: circa <strong>$545.000</strong> all\'anno. Questo è solo l\'inizio.' },
          { type: 'heading', level: 3, text: 'Inefficienze e Costi Nascosti' },
          { type: 'paragraph', text: 'Questo è più difficile da calcolare, poiché molte inefficienze sono viste come "costo del fare business". Includono:' },
          { type: 'list', items: [
              'Errori e sbagli.',
              'Ritardi nell\'esecuzione e scadenze mancate.',
              'Inserimento manuale dei dati.',
              'Perdita di opportunità per i paralegali, che devono dedicare tempo a compiti di minor valore.'
            ]
          },
          { type: 'heading', level: 3, text: 'Costo Opportunità' },
          { type: 'paragraph', text: 'Questo è un calcolo basato su molte assunzioni, ma cruciale. Cosa succederebbe se aumentassimo la capacità del 20%? E se i cicli di fatturazione fossero più rapidi? E se vincessimo più cause?' },
          { type: 'paragraph', text: 'Nel nostro caso, abbiamo stimato un costo opportunità di <strong>$370.000</strong>. Sommando questo ai costi nascosti, il costo "reale" della funzione si avvicina a <strong>1 milione di dollari</strong>.' },
        ],
      },
      {
        id: 'roi-opportunity-analysis',
        title: 'Step 2: Analisi Opportunità (Agent OS)',
        content: [
          { type: 'paragraph', text: 'Ora calcoliamo quanto costerà implementare il nuovo sistema e quali saranno i costi ricorrenti.' },
          { type: 'heading', level: 3, text: 'Costi di Implementazione (Una Tantum)' },
          { type: 'list', items: [
              '<strong>Fee di Sviluppo:</strong> $50.000 (scontata perché il cliente non possiede l\'IP).',
              '<strong>Migrazione Software:</strong> Passaggio da un vecchio sistema (Aderant) a uno nuovo (Cleo), con un costo di circa $50.000 per licenze e $5-10k per la migrazione dati.',
              '<strong>Setup Infrastruttura:</strong> Costi per server e hosting self-hosted di strumenti come N8N e Supabase, stimati in $5.000.',
              '<strong>Costi LLM:</strong> Stima di $20.000 per l\'uso di modelli come OpenAI, a causa dell\'elevata elaborazione di documenti. Si considera l\'opzione di usare modelli open-source self-hosted per ridurre i costi e aumentare la privacy.'
            ]
          },
          { type: 'quote', text: 'Investimento iniziale totale: circa <strong>$131.000</strong>.' },
          { type: 'heading', level: 3, text: 'Costi Operativi Annuali (Ricorrenti)' },
          { type: 'list', items: [
              '<strong>Licenza del Sistema AI:</strong> Stimata a $72.000 all\'anno ($6.000/mese).',
              '<strong>Licenze Software (Cleo):</strong> $50.000 all\'anno.',
              '<strong>Mantenimento di un Assistente Legale:</strong> Si consiglia di mantenere una persona "umana nel loop", con un costo di circa $71.000.',
              '<strong>Costi LLM, server, manutenzione:</strong> Inclusi nella licenza.'
            ]
          },
          { type: 'quote', text: 'Costo operativo annuale totale: circa <strong>$193.000</strong>.' },
        ],
      },
      {
        id: 'roi-benefit-projections',
        title: 'Step 3: Proiezioni dei Benefici',
        content: [
          { type: 'paragraph', text: 'Una volta implementato il sistema, quali benefici ci aspettiamo di ottenere?' },
          { type: 'heading', level: 3, text: 'Riduzione dei Costi e Aumento della Produttività' },
          { type: 'list', items: [
              '<strong>Riduzione del Personale:</strong> Risparmio di 5 stipendi di assistenti legali, per un totale di <strong>$330.000</strong>.',
              '<strong>Riduzione Supporto Paralegale:</strong> Risparmio del tempo dei paralegali, che possono concentrarsi su attività a più alto valore.',
              '<strong>Miglioramento dei Processi:</strong> Riduzione degli errori e tempi di esecuzione più rapidi.'
            ]
          },
          { type: 'heading', level: 3, text: 'Aumento dei Ricavi' },
          { type: 'paragraph', text: 'Questo è difficile da proiettare per ruoli amministrativi, ma possiamo fare delle stime educate:' },
          { type: 'list', items: [
              '<strong>Espansione della Capacità:</strong> Fatturazione più accurata (le compagnie di assicurazione contestano meno fatture), e aumento del carico di lavoro gestibile.',
              '<strong>Aumento del Tasso di Vittorie (Win Rate):</strong> Un piccolo aumento, ad esempio del 5%, può avere un grande impatto.',
              '<strong>Migliore Ritenzione dei Clienti:</strong> Un servizio migliore porta a una minore perdita di clienti (churn).',
              '<strong>Accesso 24/7:</strong> Capacità di acquisire nuovi clienti anche fuori orario, rispondendo immediatamente alle richieste.'
            ]
          },
          { type: 'quote', text: 'Il sistema lavora 24/7, gestisce il lavoro di almeno 6 persone e libera tempo per avvocati e paralegali, portando a più casi, più vittorie e più clienti.' },
        ],
      },
      {
        id: 'roi-calculation-step',
        title: 'Step 4: Calcolo del ROI',
        content: [
          { type: 'paragraph', text: 'Ora mettiamo insieme costi e benefici per calcolare il ritorno sull\'investimento, specialmente nel primo anno.' },
          { type: 'heading', level: 3, text: 'ROI Anno 1 e Payback Period' },
          { type: 'list', items: [
              '<strong>Costo Totale Anno 1:</strong> Investimento Iniziale + Costo Operativo Annuale ≈ $131k + $193k = <strong>$324k</strong> (arrotondato a $330k nell\'esempio).',
              '<strong>Beneficio Netto:</strong> Benefici Totali - Costo Totale ≈ $760k - $330k = <strong>$430k</strong>.',
              '<strong>ROI Anno 1:</strong> (Beneficio Netto / Costo Totale) * 100 = <strong>131%</strong>.',
              '<strong>Payback Period:</strong> (Investimento Iniziale / Beneficio Mensile) ≈ $131k / $35k ≈ <strong>3.7 mesi</strong>.'
            ]
          },
          { type: 'quote', text: 'Un ROI del 131% nel primo anno è un risultato eccezionale, reso possibile dalla natura trasformativa dell\'IA.' },
          { type: 'heading', level: 3, text: 'Ritorno Pluriennale' },
          { type: 'paragraph', text: 'Proiettando su un orizzonte di 5 anni, i numeri diventano ancora più impressionanti. Mantenendo i benefici costanti (una stima conservativa) e considerando la diminuzione dei costi operativi, il ROI può crescere esponenzialmente.' },
          { type: 'list', items: [
              '<strong>ROI Anno 1:</strong> 131%',
              '<strong>ROI Anno 5:</strong> 2200%'
            ]
          },
        ],
      },
      {
        id: 'roi-trends-scaling',
        title: 'Step 5: Trend dei Costi e Scalabilità',
        content: [
          { type: 'paragraph', text: 'Analizziamo come i costi evolvono nel tempo e cosa significa scalare il sistema.' },
          { type: 'heading', level: 3, text: 'Trend dei Costi LLM' },
          { type: 'paragraph', text: 'I costi dei token per i modelli LLM stanno diminuendo rapidamente (es. -50% in un anno per OpenAI). Abbiamo proiettato un calo annuale conservativo del <strong>15%</strong>. Questo perché i modelli diventeranno una commodity, e il valore si sposterà sullo strato applicativo.' },
          { type: 'quote', text: 'I modelli in sé avranno valore zero. Le applicazioni che li usano avranno valore.' },
          { type: 'heading', level: 3, text: 'Economie di Scala' },
          { type: 'paragraph', text: 'Una volta costruita la base del sistema, aggiungere nuove funzionalità o utenti ha un costo che scala in modo <strong>sub-lineare</strong>. Ogni unità di costo aggiuntiva è più piccola della precedente. Questo significa che i margini aumentano con la scala.' },
          { type: 'diagram', name: 'CostBenefitCurvesDiagram', caption: 'Le curve dei costi tradizionali e dei costi AI divergono nel tempo, aumentando i risparmi.' },
        ],
      },
      {
        id: 'roi-define-success',
        title: 'Step 6: Definire il Successo e Decidere',
        content: [
          { type: 'paragraph', text: 'Un ROI positivo non è sufficiente per dare il via libera. È cruciale definire cosa significa "successo" e avere un framework per la decisione.' },
          { type: 'heading', level: 3, text: 'KPI e Obiettivi Corretti' },
          { type: 'paragraph', text: 'I KPI per un sistema AI non sono sempre gli stessi di un team umano. Un sistema AI potrebbe avere un tasso di conversione inferiore (es. 65% vs 80% umano) ma compensare con un volume, una velocità e una disponibilità 24/7 molto maggiori, portando a un risultato finale migliore.' },
          { type: 'quote', text: 'Qual è l\'obiettivo finale? Aumento dei ricavi? Aumento dei margini? Riduzione dei costi operativi? I KPI devono misurare questo.' },
          { type: 'heading', level: 3, text: 'Framework Decisionale (Go/Caution/Stop)' },
          { type: 'list', items: [
              '<strong>GO (Procedi):</strong> ROI > 75% nel primo anno; payback < 12 mesi; l\'AI può eseguire in modo affidabile la maggior parte dei workflow; il successo è chiaramente definibile.',
              '<strong>CAUTION (Prudenza):</strong> ROI tra 30-75%; payback entro 18 mesi; l\'AI gestisce solo una parte dei processi; il successo è più qualitativo ("lo vedi quando funziona").',
              '<strong>STOP (Fermati):</strong> ROI < 30%; payback > 18 mesi; l\'AI non può eseguire in modo affidabile i workflow; il successo non è definibile.'
            ]
          },
        ],
      },
      {
        id: 'roi-results-takeaways',
        title: 'Risultati e Punti Chiave',
        content: [
          { type: 'paragraph', text: 'Nel nostro caso di studio, la decisione è stata un chiaro "GO".' },
          { type: 'heading', level: 3, text: 'Risultati Reali' },
          { type: 'list', items: [
              'Riduzione dell\'overhead del team dell\'<strong>84%</strong>.',
              'Le scadenze mancate sono scese quasi a zero.',
              'L\'accuratezza dell\'esecuzione è aumentata del <strong>95%</strong>.',
              'Il ROI conservativo era del 124%, quello effettivo ha raggiunto il <strong>254%</strong>.'
            ]
          },
          { type: 'heading', level: 3, text: 'Punti Chiave (Takeaways)' },
          { type: 'list', items: [
              'Il costo totale è molto più degli stipendi. Considera sempre le inefficienze e i costi opportunità.',
              'Il ROI si accumula nel tempo, crescendo in modo esponenziale.',
              'Modella sempre le proiezioni in modo conservativo. I numeri sono già "pazzi" di per sé.',
              'Trova il "volano" (flywheel): identifica i processi che, se automatizzati, generano il maggior valore e liberano capitale da reinvestire in altre automazioni.'
            ]
          },
        ],
      },
    ],
  },
];
