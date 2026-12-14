#! /bin/bash
### Rebuild the subclasses that still inherit from an old class version, and commit
### Runs rebuildStaleSubclasses.topaz, which reads GT_REBUILD_SOURCE and
### GT_REBUILD_DRY_RUN from this environment (see that file)
### Exits with 0 if success, 1 if failed

error() {
  echo ERROR: $* 1>&2
}

while getopts "s:p:T:" opt; do
  case $opt in
    s) STONE=$OPTARG ;;
    p) GSPWD=$OPTARG ;;
    T) TEMPOBJ=$OPTARG ;;
    :)
      error "Option -$OPTARG requires an argument."
      exit 1
     ;;
    *)
      exit 1
     ;;
  esac
done

if [ "a$STONE" = "a" ]; then
  error "Missing stone name parameter."
  exit 1
fi

if [ "a$GSPWD" = "a" ]; then
   GSPWD=swordfish
fi

if [ "a$TEMPOBJ" = "a" ]; then
   TEMPOBJ=200000
fi

GT4GEMSTONE_RELEASE_HOME="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

topaz -l -T $TEMPOBJ << EOF
iferr 1 stk
iferr 2 stack
iferr 3 exit
set gemstone ${STONE}
set username SystemUser
set password ${GSPWD}
login
input ${GT4GEMSTONE_RELEASE_HOME}/rebuildStaleSubclasses.topaz
commit
errorCount
logout
exit
EOF

if [ $? = 0 ]
    then
        exit 0
    else
        echo !!!!!!!!!!!
        echo REBUILD FAILED for stale subclasses
        echo !!!!!!!!!!!
        exit 1
fi
