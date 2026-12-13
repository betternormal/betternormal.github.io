---
title: 'MSSQL'
date: '2021-03-29'
tags: ['MSSQL']
draft: false
summary: '데이터베이스는 현실에서 일어나는 3차원의 정보를 2차원으로 입력하는 곳이다. MSSQL에서의 자동커밋을 끄기 위해서 트랜잭션을 선언한후 작업한다. BEGIN TRANS COMMIT ROLLBACK 중간에 문제가 생기더라고 롤백으로 되돌릴 수 있다. DBMS(Oracle…'
---

# MSSQL

데이터베이스는 현실에서 일어나는 3차원의 정보를 2차원으로 입력하는 곳이다.

![Untitled (2)](https://user-images.githubusercontent.com/64571546/112786438-38a61c00-9091-11eb-88b7-b8dce36c441a.png)

![Untitled (3)](https://user-images.githubusercontent.com/64571546/112786469-4491de00-9091-11eb-9143-1548263fb223.png)

![basic](https://user-images.githubusercontent.com/64571546/112786478-4a87bf00-9091-11eb-9900-67d8f3c9e671.PNG)

### 트랜잭션

MSSQL에서의 자동커밋을 끄기 위해서 트랜잭션을 선언한후 작업한다.

BEGIN TRANS

COMMIT

ROLLBACK

중간에 문제가 생기더라고 롤백으로 되돌릴 수 있다.

# ANSI SQL

**DBMS**(Oracle, My-SQL, DB2 등등)**들에서 각기 다른 SQL를 사용**하므로, **미국 표준 협회**(American National Standards Institute)**에서** 이를 표준화하여 **표준 SQL문을 정립 시켜 놓은 것**이다.

# ANSI SQL 특징

1. 표준 SQL문이기 때문에 DBMS의 종류에 제약을 받지 않는다. (MSSQL, MySQL, Oracle..)
2. 테이블간의 Join 관계가 FROM 에서 명시되기 때문에 WHERE 문에서 조건만 확인하면 된다.

**ANSI ( American National Standards Institute) / 미국표준협회**

여러 데이터베이스들의 SQL들이 제공해주는 특성에 따라 SQL이 다를 수 있다.

하지만 ANSI 표준으로 작성된 SQL은 모든 데이터베이스에서 호환된다.

그러므로 ANSI SQL 작성하게끔 습관을 들이는 것이 좋다.

# MSSQL 장점

- SELECT top1 속도가 매우빠름, 여러개의 서브쿼리 추가해도 속도차이가 거의없다.
- agent 시간예약 기능
- SQL문 상단에 변수사용 가능

## stored procedure

저장 프로시저 또는 스토어드 프로시저(stored procedure)는 일련의 쿼리를 마치 하나의 함수처럼 실행하기 위한 쿼리의 집합이다.

일반 함수가 하는것과 비슷한 일을 하고개념도 비슷하다. 다만 차이점은 DB서버측에 위치한다는 것이다. ( 리턴값을 넘겨주는 방식에서 함수와는 약간의 차이가 있습니다.)

**장점**

DB 서버측에 저장 프로시져로 넣어놓으면 일관성있고 관리가 쉬워지며 유지보수가 용이하다

## 쿼리문 내에서 다른 db에 조회

**서버간 연결이 선행작업으로 설정되어있어야 함.**

SELECT \* FROM [SERVER IP].[DB NAME].[dbo].[TABLE NAME] WHERE [CONDITION]

**Example)**

SELECT \* FROM [192.168.0.1].[dbTest].[dbo].[tblTest] WHERE flag = 'Y'

## null은 조건문이 적용되지 않는다.( is null처리를 해야함)

### **ISNULL함수**

ISNULL함수는 Microsoft SQL Server의 내장함수이며 칼럼이 NULL값일 경우 다른값으로 대체할 수 있는 기능이 있습다. 데이터베이스를 사용하다보면 파라미터로 NULL값이 오거나 칼럼안에 NULL값이 들어있는 등 경우에 따라 NULL값을 적절히 처리해줘야하는 경우가 많은데 이럴때 유용하게 쓰일 수 있는 함수이다.

**사용법**

```
--문법--
ISNULL(칼럼,칼럼이 NULL일경우 대체할 값)
--예시--
ISNULL(Colum,0)
```

## 공백제거

MSSQL에서의 Trim 함수

LTrim 과 RTrim

왼쪽, 오른쪽에 존재하는 공백을 모두 제거하고 싶을 때는 LTrim, RTrim을 함께 사용한다.

```
select ltrim(rtrim(memo)) from TestTable;
```

가운데공백까지 제거하려면 replace를 사용한다.

```
select replace(memo, ' ', '') from TestTable

```

## 함수사용은 오른쪽에 하는게 좋다.

where절의 첫번째 가 함수로 오면 전체를 탐색하기때문에 시간이 많이 소요된다.

# 서브쿼리는 느리다. select top1을 사용한다.(MSSQL 특징)

# group by와 distinct의 차이점

**GROUP BY절이란?**

테이블 SELECT시 조회 결과를 그룹으로 묶어서 그 결과를 가져오는 역할을 한다.

**DISTINCT절이란?**

DISTINCT는 GROUP BY절과 마찬가지로 조회결과를 그룹으로 묶어서 그 결과를 가져온다.

주로 UNIQUE한 컬럼을 조회할 경우 사용되는 구절이다.

**GROUP BY절과 DISTINCT의 차이점**

두 구절은 똑같이 그룹을 지어준다는것에 대해 공통점이 있다.

하지만 두 구절의 차이는 GROUP BY는 결과물을 정렬해서 표현하고

DISTINCT는 결과물을 정렬하지 않는다.

즉 정렬이 필요하다면 GROUP BY절을 사용하면 되고 그것이 아니라면 DISTINCT절을 사용하면 된다.

정렬이 필요하지않다면 DISTINCT절을 사용하는것이 속도면에서 GROUP BY절보다 빠르다

# len / datalength의 차이점

LEN 함수는 자리수를, DATALENGTH 함수는 바이트수를 반환한다.

## datetime

varchar와 datetime 두가지의 타입이 쓰인다.

조회, 보기만 할 때는 datetime 사용

검색시 값으로 넣는 용도로는 varchar사용

## 트랜잭션(begin tran)

begin tran

commit

rollback

미리 설정한다. 트랜잭션에서 문제가 있을 경우 rollback한다.

commit을 안하면 lock상태로 빠져버린다.

## HAVING

GROUP BY를 통해 묶인 그룹에 대해 조건을 건다.(WHERE과 비슷하지만 집계함수 사용유무가 차이점)

```sql
SELECT [컬럼명] FROM [테이블명] GROUP BY [컬럼명] HAVING [조건절]
```

## COUNT

조회된 데이터의 개수를 반환

조건, 중복제거와 함께 사용할 수 있다.

```sql
1. SELECT
    count(*) FROM table1
WHERE place = '인천'
2. SELECT
    count(DISTINCT place) FROM table1
```

- 있는지 없는지를 검색할 때는 count보다는 Exist로 처리하는게 빠르다.

## Pattern Matching

?는 한글자 %는 와일드카드

like %를 양쪽에 사용하면 속도가 많이 느려진다. 뒤에붙이는건 괜찮다.

## 따옴표 문제

it's ⇒ 'it''s'

## order by

select문 사용시에 order by는 반드시 있어야 한다. 매번 순서가 다르게 나오면 사용자가 혼란스럽다.

order by는 칼럼마다 적용시킬 수 있다.

문자열과 상수(숫자)의 ordering 순서는 다르다.

ex) 1 11 2, 1 2 3

mssql은 order by 내부에 함수를 사용할 수 있다.

## **Union과 UnionAll**

Union은 여러개의 SQL문을 합쳐 하나의 SQL문으로 만들어주는 방법이다.

두개의 쿼리의 합집합을 만들어준다.

Union과 UnionAll은 두 쿼리문을 하나로 합쳐준다는것에 공통점이 있다.

하지만 Union은 두 쿼리의 결과의 중복값을 제거해서 보여주고,

UnionAll은 중복된값도 전부 다 보여준다는 차이점이 있다.

Union은 중복값제거를 위해 연산을 한번 더 해야하기때문에 UnionAll이 Union보다 더 빠르다.

## 문자열결합

**MSSQL은 (+)기호를 이용하여 문자열합치기가 가능하**다.

```sql
SELECT a, b, a+'-'+b total

FROM table
```

int 타입의 컬럼과 nvarchar 타입의 컬럼을 붙일 때

```sql
SELECT 'http://' + CAST(컬럼명 AS nvarchar(10)) AS URL

FROM TABLE A
```

형변환을 해줘야 한다.

출처:

[https://kkani.tistory.com/entry/문자열-붙이기-CONCAT](https://kkani.tistory.com/entry/%EB%AC%B8%EC%9E%90%EC%97%B4-%EB%B6%99%EC%9D%B4%EA%B8%B0-CONCAT)

# **SUBSTRING**

SubString함수의 기능은 문자열을 받아서 일정한 영역만큼 잘라낸 후 리턴하는 기능을 가지고 있다.

주민등록번호만으로도 성별을 잘라서 활용하거나 날짜를 잘라서 월별로 그룹을 만드는등

다양한 방법으로 활용 가능하다.

**사용법**

```sql
--문법--
SUBSTRING(문자열,시작자리번호,자를문자수)
--예시--
SUBSTRING(resident_number,0,6)
```

### **LEFT**

Left함수는 문자열을 받아서 왼쪽부터 원하는 길이만큼 자르는 함수이다.

### **RIGHT**

RIGHT함수는 LEFT함수와 기능은 같지만 방향만 다른 함수입니다.

RIGHT함수는 문자열을 받아서 오른쪽부터 원하는 길이만큼 자르는 함수이다.

**사용법**

```sql
--문법--
RIGHT(문자열,길이)
--예시--
RIGHT(NAME,3)
```

# **MERGE**

있으면 업데이트, 없으면 삽입

```sql
<insert id="insertCITES" parameterType="hashmap">
		MERGE [LCS_V2].[dbo].[C_1156_CITES] as c
		USING (
			SELECT
				#{brd} as brd
				,#{pum_desc} as pum_desc
				,#{ok_num} as ok_num
				,#{hs_code} as hs_code
				,#{bl_num} as bl_num
		) as u
		ON c.pum_desc = u.pum_desc
		AND c.ok_num = u.ok_num
		AND c.hs_code = u.hs_code
		AND c.brd = u.brd
		AND c.bl_num = u.bl_num
			WHEN NOT MATCHED THEN
		INSERT
		(
		  [gb]
	      ,[in_date]
	      ,[brd]
	      ,[bl_num]
	      ,[inv_num]
	      ,[p]
	      ,[pum_desc]
	      ,[aply_date]
	      ,[ok_date]
	      ,[val_term]
	      ,[ok_num]
	      ,[ok_qty]
	      ,[cus_qty]
	      ,[rest_qty]
	      ,[reg_dt]
	      ,[last_rc_date]
	      ,[hs_code]
		)
		VALUES (
			#{gb}
			,#{in_date}
			,#{brd}
			,#{bl_num}
			,#{inv_num}
			,#{p}
			,#{pum_desc}
			,#{aply_date}
			,#{ok_date}
			,#{val_term}
			,#{ok_num}
			,#{ok_qty}
			,#{cus_qty}
			,#{rest_qty}
			,GETDATE()
			,GETDATE()
			,#{hs_code}
		)
		<selectKey resultType="int" keyProperty="idx" order="AFTER">
        	select @@identity
   		</selectKey>
			WHEN MATCHED THEN
		UPDATE SET
			[gb] = #{gb}
			,[in_date] = #{in_date}
			,[brd] = #{brd}
			,[bl_num] = #{bl_num}
			,[inv_num] = #{inv_num}
			,[p] = #{p}
			,[pum_desc] = #{pum_desc}
			,[aply_date] = #{aply_date}
			,[ok_date] = #{ok_date}
			,[hs_code] = #{hs_code}
			,[val_term] = #{val_term}
			,[ok_num] = #{ok_num}
			,[ok_qty] = #{ok_qty}
			,[cus_qty] = #{cus_qty}
			,[rest_qty] = #{rest_qty}
			,[last_rc_date] = GETDATE();

	</insert>
```
