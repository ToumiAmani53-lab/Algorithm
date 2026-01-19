VAR
P:array-of-integer(4)
K:array-of-integer(5)
i:integer
j:integer
sum:integer
F:boolean
BEGIN
sum:=0
For i from 0 to 3 DO;
F=False
For j from 0 to 4 DO;
if P[i]=K[j] ;
F=True;
end if ;
end For;
if F= False;
sum:=sum + P[i];
end if 
end For
For j from 0 to 4 DO;
F=False ;
For i from 0 to 3 DO;
if p[i]=K[j];
F:=True;
end if;
end For;
if F=False;
sum=sum+K[j];
end if;
end For;
Write(sum)
end

